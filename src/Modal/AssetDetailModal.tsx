import { useEffect, useState } from "react";
import { useAssetModalStore } from "../_store/assetModalStore";
import { CustomInput } from "../Common/CustomInput";
import { CustomButton } from "../Common/CustomButton";

function AssetDetailModal() {
  const isOpen = useAssetModalStore((state) => state.isOpen());
  const closeModal = useAssetModalStore((state) => state.closeModal);
  const data = useAssetModalStore((state) => state.getData());
  const [notes, setNotes] = useState<string>(data?.notes || "");

  useEffect(() => {
    if (data) {
      setNotes(data.notes);
    }
    else {
      setNotes("");
    }
  }, [data]);

  const close = ()=>{
    console.log("Closing modal");
    closeModal();
  };

  if (!isOpen || !data) { return null; }
  
  return (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div
      className="fixed inset-0 bg-black opacity-50"
      onClick={closeModal}
    ></div>
    <div className="bg-slate-800 rounded-lg p-6 z-10 w-[800px] h-[600px] overflow-y-auto text-xl">
      <p className="text-gray-400 text-sm mb-2">
        アセットID: {data.id || "-"}
      </p>
      <h2 className={`text-2xl font-bold mb-4${!data.exist ? " text-red-500" : ""}`}>
        {data.name}
      </h2>
      <div className="flex flex-col gap-2 ml-3 mb-8">
        <p>ファイルタイプ: {data.type}</p>
        <p>パス: {data.relativePath}</p>
        <div className="flex flex-col text-xl">
          <p>メモ:</p>
          <CustomInput
            className="w-[600px] p-2 rounded-xl"
            value={notes}
            onChange={(val) => setNotes(val as string)}
          />
        </div>
      </div>

      <div>
        <h4>関連チケット</h4>
        <CustomButton
          className="p-2 rounded-xl"
          type="primary"
        >
          チケット追加
        </CustomButton>
      </div>

      <div className="flex flex-col gap-4 mt-4">
        {!data.exist?
        <div className="flex gap-2">
          <CustomButton className="p-2 rounded-xl" type="primary">アセットを登録</CustomButton>
          <CustomButton className="p-2 rounded-xl" type="secondary">アセット参照先を更新</CustomButton>
        </div>
        :<div className="flex gap-2">
          <CustomButton className="p-2 rounded-xl" type="primary">更新</CustomButton>
          <CustomButton className="p-2 rounded-xl" type="danger">削除</CustomButton>
        </div>
        }
      </div>
    </div>
  </div>
  );
}

export default AssetDetailModal;