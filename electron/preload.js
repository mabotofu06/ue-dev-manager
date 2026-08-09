const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  selectFile: () => ipcRenderer.invoke('select-file'),
  selectFiles: () => ipcRenderer.invoke('select-files'),
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  selectUproject: () => ipcRenderer.invoke('select-uproject'),

  scanProjectFolder: () => ipcRenderer.invoke("scan-project-folder"),

  writeAssetJson: (data) => ipcRenderer.invoke("write-asset-json", data),
  postTicketSub: (id, data) => ipcRenderer.invoke("post-ticket-sub", id, data),

  readTicketSub: () => ipcRenderer.invoke("read-ticket-sub")
})