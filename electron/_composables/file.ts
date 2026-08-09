import fs from 'fs/promises';
import path from 'path';
import { getProjectSetting } from '../fileSelect';
import type { FileEntry } from '../../src/_interfaces/electron';
import type { AssetData } from '../../src/_interfaces/data';
import { readAssetJson } from './file/asset';

export const findFiles = async (dirPath: string): Promise<FileEntry> => {
	const projectSetting = getProjectSetting();
	if(!projectSetting) return {};

	const excludes
		= (projectSetting.asset.excludes || [])
			.map(exclude => path.join(projectSetting.project.path, exclude));
	const [entries, meta] = await Promise.all([
		fs.readdir(dirPath, { withFileTypes: true }),
		readAssetJson()
	]);
  console.log(`Scanning directory: ${dirPath}, found ${entries.length} entries.`);

  const directories = entries.filter(entry => entry.isDirectory());
  const result: FileEntry = {};
  for (const dir of directories) {
    const fullPath = path.join(dirPath, dir.name);
		// 除外するパスならスキップ
		if (excludes.some(excludePath => fullPath.startsWith(excludePath))) continue;
		// 再帰的にディレクトリを探索
    result[dir.name] = await findFiles(fullPath);
  }

	const types = projectSetting.asset.types;

  const files: AssetData[]
    = entries
    	.filter((entry) => {
				if(!entry.isFile()) return false;
				const fullPath = path.join(dirPath, entry.name);
				if (excludes.some(excludePath => fullPath.startsWith(excludePath))) {
					console.log(`Excluding file: ${fullPath}`);
					return false;
				}
				return true;
			})
      .map(entry => {
				const relativePath = path.relative(projectSetting.project.path, dirPath);
				const assetMeta: AssetData | undefined
					= Object.entries(meta)
						.map(([id, meta]) => ({
							id,
							type: "0",
							exist: false,
							...meta
						}))
						.find((meta) => {
							return path.join(meta.relativePath, meta.name) === path.join(relativePath, entry.name)
						});

				const fileExtension = path.extname(entry.name).slice(1).toLowerCase();
				const typeEntry = Object.entries(types)
					.find(([_, type]) => type.extensions.includes(fileExtension));

				const type = typeEntry ? typeEntry[1].label : "なし"; // デフォルトのタイプを"0"に設定

				return {
					id: assetMeta?.id || '',
					name: assetMeta?.name || entry.name,
					notes: assetMeta?.notes || "",
					type:  type,
					relativePath: (assetMeta?.relativePath || relativePath) || "\\",
					exist: assetMeta ? true : false,
				}
			});

  result['files'] = files;

  return result;
}