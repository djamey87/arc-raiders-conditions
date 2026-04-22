import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import { fetchConditions, Condition } from './scraper'

let mainWindow: BrowserWindow | null = null
let cachedConditions: Condition[] = []
let lastUpdated: number | null = null
let refreshTimer: ReturnType<typeof setInterval> | null = null

async function doFetch(): Promise<void> {
  try {
    cachedConditions = await fetchConditions()
    lastUpdated = Date.now()
    mainWindow?.webContents.send('conditions:update', { conditions: cachedConditions, lastUpdated })
  } catch (err) {
    console.error('Failed to fetch conditions:', err)
    mainWindow?.webContents.send('conditions:error', String(err))
  }
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 700,
    height: 520,
    minWidth: 500,
    minHeight: 400,
    show: false,
    title: 'Arc Raiders — Map Conditions',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow!.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.arc-raiders-conditions')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('conditions:get', () => ({
    conditions: cachedConditions,
    lastUpdated
  }))

  ipcMain.handle('conditions:refresh', async () => {
    await doFetch()
    return { conditions: cachedConditions, lastUpdated }
  })

  createWindow()

  // Initial fetch then every 15 minutes
  doFetch()
  refreshTimer = setInterval(() => doFetch(), 15 * 60 * 1000)

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (refreshTimer) clearInterval(refreshTimer)
  if (process.platform !== 'darwin') app.quit()
})
