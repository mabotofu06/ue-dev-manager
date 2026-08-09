import fs from 'fs/promises';
import path from 'path';
import { AssetJson } from '../../src/_interfaces/json';
import { writeTicketSubJson } from '../_composables/file/ticketSub';
import { PostTicketSubData } from '../../src/_interfaces/api';
import { readAssetJson } from '../_composables/file/asset';
import { readTicketMetadataJson } from '../_composables/file/ticketMetadata';
import { readTicketSubJson } from '../_composables/file/ticketSub';

export const writeAssetMetadata = async (_: Electron.IpcMainInvokeEvent, json: AssetJson): Promise<{status: 200 | 500}> => {
  try {
    const filePath = path.join(process.cwd(), 'public', 'metadata', 'asset.json');
    const content = JSON.stringify(json, null, 2);
    await fs.writeFile(filePath, content);

		return { status: 200 };
  } catch (error) {
    console.error('Failed to write asset meta:', error);
    return { status: 500 };
  }
};


export const postTicketSub = async (_: Electron.IpcMainInvokeEvent, id: string, data: PostTicketSubData): Promise<{status: 200 | 500}> => {
  try {
    const [meta, asset, sub] = await Promise.all([
      readTicketMetadataJson(),
      readAssetJson(),
      readTicketSubJson()
    ]);
    //チケットメタ情報があるか確認
    if(!meta[id]) {
      console.error(`Ticket ID ${id} not found in metadata.`);
      return { status: 500 };
    }
    //アセットメタ情報があるか確認
    for(const assetKey of Object.keys(asset)) {
      if(data.assets.includes(assetKey) && !asset[assetKey]) {
        console.error(`Asset key ${assetKey} not found in asset metadata.`);
        return { status: 500 };
      }
    }
    //チケットサブ情報を更新
    sub[id] = {
      ticket: data.tickets,
      asset: data.assets
    };
    await writeTicketSubJson(sub);

    return { status: 200 };
  } catch (error) {
    console.error('Failed to post ticket subscription:', error);
    return { status: 500 };
  }
};