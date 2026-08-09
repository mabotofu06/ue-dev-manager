import { app, BrowserWindow, dialog, ipcMain } from 'electron'
import { selectFile, selectFileList, selectFolder, selectUproject, scanProjectFolder } from './fileSelect'
import { postTicketSub, writeAssetMetadata } from './_icp/writeFile'
import path from 'node:path'
import { readTicketSub } from './_icp/readFile'

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  win.loadURL('http://localhost:3000')
  win.webContents.openDevTools()
}

// IPCハンドラの登録
ipcMain.handle('select-file', selectFile)
ipcMain.handle('select-files', selectFileList)
ipcMain.handle('select-folder', selectFolder)
ipcMain.handle('scan-project-folder', scanProjectFolder)
ipcMain.handle('select-uproject', selectUproject)

ipcMain.handle('write-asset-json', writeAssetMetadata)
ipcMain.handle('post-ticket-sub', postTicketSub)

ipcMain.handle('read-ticket-sub', readTicketSub)


app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})