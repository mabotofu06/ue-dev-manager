import React from "react";
import { useAssetListModalStore } from "../_store/assetListModalStore";
import { useTicketListModalStore } from "../_store/ticketListModalStore";
import type { TicketAbsData } from "../_interfaces/data";

const AddButton = ({children, onClick}: {children: React.ReactNode, onClick?: () => void}) => {
  return (
    <button onClick={onClick} className="bg-blue-700 text-white p-1 rounded text-xs mt-2 ms-2">+{children}</button>
  );
}

interface Props {
  fileList: {name: string; path: string}[];
  ticketList: TicketAbsData[];
}

function AdditionalInfo(props: Props) {
  const openAssetListModal = useAssetListModalStore(state => state.openModal);
  const openTicketListModal = useTicketListModalStore(state => state.openModal);

  return (
        <div className="flex flex-col text-md ms-2 w-[600px]">
            <div className="flex flex-col items-start mb-4">
                <h4 className="border-b w-full">関連チケット</h4>
                <ul>
                    {props.ticketList.map((ticket) => (
                        <li key={ticket.id}>{ticket.title}</li>
                    ))}
                </ul>
                <AddButton onClick={()=>openTicketListModal()}>
                    チケットを追加
                </AddButton>
            </div>

            <div className="flex flex-col items-start mb-4">
                <h4 className="border-b w-full">関連ファイル</h4>
                <ul>
                    {props.fileList.map((file, index) => (
                        <li key={index}>{file.name}</li>
                    ))}
                </ul>
                <AddButton onClick={()=>openAssetListModal([])}>
                    ファイルを追加
                </AddButton>

            </div>

            <div className="flex flex-col items-start mb-4">
                <h4 className="border-b w-full">Git情報</h4>
                <AddButton onClick={() => {}}>
                    リポジトリを追加
                </AddButton>
                <AddButton onClick={() => {}}>
                    ブランチを追加
                </AddButton>
                <AddButton onClick={() => {}}>
                    コミットを追加
                </AddButton>
                <AddButton onClick={() => {}}>
                    PRを追加
                </AddButton>

            </div>

            <div className="flex flex-col items-start mb-4">
                <h4 className="border-b w-full">リンク</h4>
                <AddButton onClick={() => {}}>
                    リンクを追加
                </AddButton>
            </div>
        </div>
    );
}

export default AdditionalInfo;