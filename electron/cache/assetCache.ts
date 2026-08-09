import fs from 'fs';
import path from 'path';
import type { AssetJson } from '../../src/_interfaces/json';

export class AssetCache {
	private filePath: string;
	private cache: AssetJson | null;

	constructor() {
		this.filePath = path.join(process.cwd(), 'public', 'metadata', 'asset.json');
		this.cache = null;
	}

	public async read(): Promise<AssetJson | null> {
		if (this.cache) return this.cache;
		try {
			const data = await fs.promises.readFile(this.filePath, 'utf-8');
			this.cache = JSON.parse(data);
			return this.cache;
		} catch (error) {
			return null;
		}
	}

	public delete(): void {
		this.cache = null;
	}
}

export const assetCache = new AssetCache();