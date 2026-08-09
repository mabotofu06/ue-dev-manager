import fs from 'fs';
import path from 'path';
import type { AssetJson } from '../../../src/_interfaces/json';

const FILE_PATH = path.join(process.cwd(), 'public', 'metadata', 'asset.json');

export const readAssetJson = async (): Promise<AssetJson> => {
  try {
    if (!fs.existsSync(FILE_PATH)) return {};
    const data = await fs.promises.readFile(FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read asset JSON:", error);
    return {};
  }
}

export const writeAssetJson = async (data: AssetJson): Promise<void> => {
  try {
    await fs.promises.writeFile(FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error("Failed to write asset JSON:", error);
  }
};

