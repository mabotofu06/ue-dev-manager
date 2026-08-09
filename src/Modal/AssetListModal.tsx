import { useEffect, useState } from "react";
import { useAssetListModalStore } from "../_store/assetListModalStore";
import { FileEntry } from "../_interfaces/electron";
import { AssetData } from "../_interfaces/data";
import { PropsValue } from "../_interfaces/type";
import { CustomButton } from "../Common/CustomButton";

function FileEntryTree({ entry, assetIds,hidden }:
  { entry: FileEntry, assetIds: PropsValue<string[]>, hidden: PropsValue<{ [key: string]: boolean }> }
) {
  const [_assetIds, _] = assetIds;
  const [_hidden, setHidden] = hidden;
  const entrys: { [key: string]: FileEntry }[] = Object.entries(entry)
    .filter(([key, _]) => key !== "files")
    .map(([key, value]) => ({ [key]: value } as { [key: string]: FileEntry }));

  const files: AssetData[] = (entry["files"] as AssetData[]) || [];

  return (
    <ul className="flex flex-col gap-2 ms-4">
      <AssetList assetList={files} assetIds={assetIds} />
      {entrys.map((subEntry) => (
        <li key={Object.keys(subEntry)[0]}>
          <span className="font-bold border-b"
            onClick={() => {
              setHidden(() => ({
                ..._hidden,
                [Object.keys(subEntry)[0]]: !_hidden[Object.keys(subEntry)[0]],
              }));
            }}
          >
            {Object.keys(subEntry)[0]}
          </span>
          { _hidden[Object.keys(subEntry)[0]] && (
            <FileEntryTree
              entry={Object.values(subEntry)[0]}
              assetIds={assetIds}
              hidden={hidden}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

function AssetList({ assetList, assetIds }: { assetList: AssetData[], assetIds: PropsValue<string[]> }) {
  const [_assetIds, setAssetIds] = assetIds;
  const handleCheckboxChange = (assetId: string) => {
    if (_assetIds.includes(assetId)) {
      setAssetIds(_assetIds.filter((id) => id !== assetId));
    } else {
      setAssetIds([..._assetIds, assetId]);
    }
  };

  return (
    <ul>
      {assetList.map((asset) => (
        <li
          key={asset.id}
          onClick={() => handleCheckboxChange(asset.id)}
          className="flex items-center gap-2"
        >
          <input
            className="w-4 h-4"
            type="checkbox"
            checked={_assetIds.includes(asset.id)}
            onChange={() => handleCheckboxChange(asset.id)}
            disabled={!asset.exist}
          />
          <span>{asset.name}</span>
        </li>
      ))}
    </ul>
  );
}

interface Props {
  asset: FileEntry;
  assetIds: PropsValue<string[]>;
}

function AssetListModal(props: Props) {
  const isOpen = useAssetListModalStore((state) => state.isOpen());
  const closeModal = useAssetListModalStore((state) => state.closeModal);

  const [hidden, setHidden] = useState<{ [key: string]: boolean }>({});
  const [assetIds, setAssetIds] = props.assetIds;

  useEffect(() => {
    if (!isOpen){
      setHidden({});
      return;
    }
    else {
    }
  }, [isOpen]);


  if (!isOpen || !props.asset) { return null; }
  
  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div
      className="fixed inset-0 bg-black opacity-50"
      onClick={closeModal}
    ></div>
    <div className="bg-slate-800 rounded-lg z-10 w-[800px] overflow-y-auto text-xl">
      <div className="bg-slate-900 rounded-t-lg p-3 text-2xl font-bold">
        アセットファイル選択
      </div>
      <div className="h-[800px] overflow-y-auto">
        <FileEntryTree entry={props.asset} assetIds={[assetIds, setAssetIds]} hidden={[hidden, setHidden]} />
      </div>
      <div className="flex justify-between p-3">
        <CustomButton
          className="p-2 rounded-lg"
          type="secondary"
          onClick={() => setAssetIds([])}
        >
          選択解除
        </CustomButton>
        <CustomButton
          className="p-2 rounded-lg"
          type="primary"
        >
          選択
        </CustomButton>
      </div>
    </div>
  </div>
  );
}

export default AssetListModal;