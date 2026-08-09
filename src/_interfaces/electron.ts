import { PostTicketSubData } from './api';
import type { AssetData } from './data';
import type { TicketSubJson } from './json';
import { AssetJson } from './json';
export {}

declare global {
  interface Window {
    electronAPI: {
      selectFile: () => Promise<string | null>
      selectFiles: () => Promise<string[] | null>
      selectFolder: () => Promise<string | null>
      selectUproject: () => Promise<string | null>
			scanProjectFolder: () => Promise<FileEntry | null>

      writeAssetJson: (data: AssetJson) => Promise<{status: 200 | 500}>
      postTicketSub: (id: string, data: PostTicketSubData) => Promise<{status: 200 | 500}>

      readTicketSub: () => Promise<TicketSubJson>
    }
  }
}

export interface FileEntry {
	[dir: string]: FileEntry | AssetData[];
}