import { useEffect, useState } from "react";
import type { FileEntry } from "../_interfaces/electron";
import type { AssetData } from "../_interfaces/data";
import { AssetJson, AssetMeta } from "../_interfaces/json";
import { v4 as uuidv4 } from 'uuid';
import { PropsValue } from "../_interfaces/type";
import { useAssetModalStore } from "../_store/assetModalStore";
import AssetDetailModal from "../Modal/AssetDetailModal";

const collectAssetMetadata = (data: FileEntry, acc: AssetJson): AssetJson => {
  const entities = Object.entries(data)
    .filter(([key]) => key !== "files")
    .map(([, value]) => value as FileEntry)

  for (const entity of entities) {
    collectAssetMetadata(entity, acc)
  }

  const targets = (data.files as AssetData[] || [])
  for (const file of targets) {
    const id = uuidv4()
    acc[id] = {
      name: file.name,
      notes: file.notes,
      relativePath: file.relativePath,
    }
  }

  return acc
}

const updateAssetMetadata = async (data: FileEntry): Promise<void> => {
  const reqJson = collectAssetMetadata(data, {})
  await window.electronAPI.writeAssetJson(reqJson)
}

function FileList({ files }: { files: AssetData[] }) {
	const openModal = (file: AssetData) => {
		useAssetModalStore.getState().openModal(file);
	}
	return (<ul>
		{files.map((file, index) => (
			<li
				key={index}
				className={`hover:bg-gray-100 hover:cursor-pointer my-1${file.exist ? "" : " text-red-500"}`}
				onClick={() => {
					console.log("Clicked file:", file);
					openModal(file);
				}}
			>
				{file.name} : {file.notes}
			</li>
		))}
	</ul>);
}

function DirectoryList({ directories, hidden }: { directories: FileEntry, hidden: PropsValue<{[dir: string]: boolean}> }) {
	const [_hidden, setHidden] = hidden;
	const assets: FileEntry = {
		files: directories.files || [],
		...directories
	};

	return (
	<div>
		{Object.entries(assets).map(([key, value]) => {
			if(key === 'files'){
				return (
				<div className="files ml-5 mb-5" key={key}>
					<FileList key={key} files={value as AssetData[]} />
				</div>);
			} else {
				return (
				<div className="directory ml-5 my-3" key={key}>
					<h2
						className="text-xl border-b cursor-pointer"
						onClick={() => setHidden({..._hidden, [key]: !_hidden[key]})}
					>
						{key}
					</h2>
					{!_hidden[key]
						? <DirectoryList directories={value as FileEntry} hidden={[_hidden, setHidden]} />
						: null}
				</div>);
			}
		})}
	</div>);
}

function Page() {
  const [assets, setAssets] = useState<FileEntry | null>(null);
	const [hidden, setHidden] = useState<{[dir: string]: boolean}>({});

  useEffect(()=>{
    window.electronAPI.scanProjectFolder()
      .then((res: FileEntry | null) => {
        console.log("Assets:", res);
        setAssets({
					files: res?.files || [],
					...res
				});
      });
    }, []);

		if(!assets) {
			return <div>Loading assets...</div>;
		}

    return (
    <div>
      <h1>Asset Page</h1>
      <p>This is the asset page content.</p>
			<button onClick={() => updateAssetMetadata(assets)}>Update Asset Metadata</button>
			<div>
				<DirectoryList key="root" directories={assets} hidden={[hidden, setHidden]} />
			</div>
			<AssetDetailModal />
    </div>
    );
}

export default Page;