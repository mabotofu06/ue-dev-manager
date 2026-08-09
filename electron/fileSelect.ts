import { dialog } from 'electron'
import { findFiles } from './_composables/file'
import fs from 'node:fs'
import path from 'node:path'
import type { ProjectSettingJson, AssetJson } from '../src/_interfaces/json'

const SETTINGS_FILE = path.join(process.cwd(), 'public', 'setting', 'project.json');
const ASSET_META_FILE = path.join(process.cwd(), 'public', 'metadata', 'asset.json');

export const getAssetMeta = async (): Promise<AssetJson | null> => {
  try {
    if (!fs.existsSync(ASSET_META_FILE)) return null
    const assetMeta: AssetJson = JSON.parse(fs.readFileSync(ASSET_META_FILE, 'utf8'))
    return assetMeta
  } catch (error) {
    console.error('Failed to read asset meta:', error)
    return null
  }
}

export function getProjectSetting(): ProjectSettingJson | undefined {
  try {
    if (!fs.existsSync(SETTINGS_FILE)) return undefined
    const setting: ProjectSettingJson = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8'))
    return setting
  } catch (error) {
    console.error('Failed to initialize project setting:', error)
    return undefined
  }
}

export const selectFolder = async () => {
  const projectSetting: ProjectSettingJson | undefined = getProjectSetting();
  const result = await dialog.showOpenDialog({
    defaultPath: projectSetting?.project.path,
    properties: ['openDirectory']
  })

  if (result.canceled) return null
  return result.filePaths[0]
}

export const selectFile = async () => {
  const projectSetting: ProjectSettingJson | undefined = getProjectSetting();
  const result = await dialog.showOpenDialog({
    defaultPath: projectSetting?.project.path,
    properties: ['openFile'],
    filters: [
      {
        name: 'Game Assets',
        extensions: [
          'fbx',
          'blend',
          'uasset',
          'png',
          'jpg',
          'jpeg',
          'wav',
          'mp3',
          'cpp',
          'h',
          'cs',
          'py',
          'js',
          'json',
          'uproject',
          'umap',
          'ini',
        ],
      },
    ],
  })

  if (result.canceled) return null
  return result.filePaths[0]
}

export const selectFileList = async () => {
  const projectSetting: ProjectSettingJson | undefined = getProjectSetting();
  const result = await dialog.showOpenDialog({
    defaultPath: projectSetting?.project.path,
    properties: ['openFile', 'multiSelections'],
    filters: [
      {
        name: 'Game Assets',
        extensions: [
          'fbx',
          'blend',
          'uasset',
          'png',
          'jpg',
          'jpeg',
          'wav',
          'mp3',
          'cpp',
          'h',
          'cs',
          'py',
          'js',
          'json',
          'uproject',
          'umap',
          'ini',
        ],
      },
    ],
  })

  if (result.canceled) return null
  return result.filePaths
}

export const selectUproject = async () => {
  const projectSetting: ProjectSettingJson | undefined = getProjectSetting();
  const result = await dialog.showOpenDialog({
    defaultPath: projectSetting?.project.path,
    properties: ['openFile'],
    filters: [
      {
        name: 'Unreal Project',
        extensions: ['uproject'],
      },
    ],
  })

  if (result.canceled) return null
  return result.filePaths[0]
}

export const scanProjectFolder = async () => {
  const projectSetting: ProjectSettingJson | undefined = getProjectSetting();
  if (!projectSetting?.project?.path) return null;
  console.log("Scanning folder for files:", projectSetting.project.path);
  // ここで選択されたフォルダを使ってスキャン処理を行う
  return await findFiles(projectSetting.project.path);
}