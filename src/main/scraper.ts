import https from 'https'
import * as cheerio from 'cheerio'

export interface Condition {
  name: string
  map: string
  startTime: number
  endTime: number
}

function fetchHtml(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36' } }, (res) => {
        let data = ''
        res.on('data', (chunk) => (data += chunk))
        res.on('end', () => resolve(data))
      })
      .on('error', reject)
  })
}

// "9:55" → 595000ms, "1:09:55" → 4195000ms
function parseCountdown(text: string): number | null {
  const parts = text.replace(/\s/g, '').split(':').map(Number)
  if (parts.some(isNaN) || parts.length < 2) return null
  if (parts.length === 2) return (parts[0] * 60 + parts[1]) * 1000
  return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000
}

export async function fetchConditions(): Promise<Condition[]> {
  const html = await fetchHtml('https://arcraiders.com/map-conditions')
  const $ = cheerio.load(html)
  const conditions: Condition[] = []
  const fetchedAt = Date.now()

  $('a[href^="/map-conditions/"]').each((_, el) => {
    const href = $(el).attr('href') ?? ''
    if (href === '/map-conditions' || href.startsWith('/map-conditions/map/')) return

    const children = $(el).children()
    const childCount = children.length
    // Nav/filter icons only have 1 child — skip them
    if (childCount < 3) return

    // Details div is always child[2]
    const detailsDiv = children.eq(2)
    const nameMapDiv = detailsDiv.children().eq(0)
    const conditionName = nameMapDiv.children().eq(0).text().trim()
    const mapName = nameMapDiv.children().eq(1).text().trim()
    if (!conditionName) return

    // The time span in the HTML is server-rendered and stale by the age of the SSR cache.
    // Active entries: status div has [active-dot, countdown] — countdown is last child.
    // Upcoming entries: status div has [countdown] only — also last child.
    const countdownText = children.eq(0).children().last().text().trim()
    const countdownMs = parseCountdown(countdownText)
    if (countdownMs === null) return

    let startTime: number
    let endTime: number

    if (childCount === 3) {
      // "Active Now": countdown = time remaining until slot ends
      endTime = fetchedAt + countdownMs
      startTime = endTime - 3_600_000
    } else {
      // "Coming Up": countdown = time until slot starts
      startTime = fetchedAt + countdownMs
      endTime = startTime + 3_600_000
    }

    conditions.push({ name: conditionName, map: mapName, startTime, endTime })
  })

  const seen = new Set<string>()
  return conditions
    .filter((c) => {
      // Round to nearest minute for dedup key to absorb SSR staleness drift
      const key = `${c.name}|${c.map}|${Math.round(c.startTime / 60000)}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((a, b) => a.startTime - b.startTime)
}
