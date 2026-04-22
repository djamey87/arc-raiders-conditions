import { contextBridge, ipcRenderer } from 'electron'
import type { Condition } from '../main/scraper'

export interface ConditionsPayload {
  conditions: Condition[]
  lastUpdated: number | null
}

contextBridge.exposeInMainWorld('arcApi', {
  getConditions: (): Promise<ConditionsPayload> => ipcRenderer.invoke('conditions:get'),
  refresh: (): Promise<ConditionsPayload> => ipcRenderer.invoke('conditions:refresh'),
  onUpdate: (cb: (payload: ConditionsPayload) => void): (() => void) => {
    const handler = (_: Electron.IpcRendererEvent, payload: ConditionsPayload): void => cb(payload)
    ipcRenderer.on('conditions:update', handler)
    return () => ipcRenderer.removeListener('conditions:update', handler)
  },
  onError: (cb: (msg: string) => void): (() => void) => {
    const handler = (_: Electron.IpcRendererEvent, msg: string): void => cb(msg)
    ipcRenderer.on('conditions:error', handler)
    return () => ipcRenderer.removeListener('conditions:error', handler)
  }
})
