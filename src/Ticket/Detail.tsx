import React, { useEffect } from "react";
import CONST from "../_constants/def";
import { getTicket, putTicketData, deleteTicketData } from "../_api/bff";
import type { AssetData, TicketAbsData, TicketData } from "../_interfaces/data";
import type { FileEntry } from "../_interfaces/electron";
import Form from "./Form";
import AssetListModal from "../Modal/AssetListModal";
import { FileEntry2AssetDataList } from "../_composables/file";
import { PostTicketSubData } from "../_interfaces/api";
import TicketListModal from "../Modal/TicketListModal";

// タスク詳細
function TicketDetail({id}: {id: string}) {
  const [ticket, setTicket] = React.useState<TicketData | null>(null);
  const [asset, setAsset] = React.useState<FileEntry | null>(null);

  const [_title, setTitle] = React.useState<string>("");
  const [_status, setStatus] = React.useState<string>(CONST.STATUS.TODO.code);
  const [_category, setCategory] = React.useState<string>("");
  const [_priority, setPriority] = React.useState<number>(CONST.PRIORITY.LOW.code);
  const [_progress, setProgress] = React.useState<string | null>(null);
  const [_dueDate, setDueDate] = React.useState<Date | null>(null);
  const [_description, setDescription] = React.useState<string>("");
  const [_assetIds, setAssetIds] = React.useState<string[]>([]);
  const [_ticketList, setTicketList] = React.useState<TicketAbsData[]>([]);
  const [fileList, setFileList] = React.useState<{name: string; path: string}[]>([]);

  useEffect(() => {
    // タスク情報、アセット情報、チケットサブ情報を1度に取得
    Promise.all([
      getTicket(id),
      window.electronAPI.scanProjectFolder(),
      window.electronAPI.readTicketSub()
    ]).then(([ticket, assets, sub]) => {
      if(!ticket || !assets || !sub ) {
        console.error("Ticket or assets not found");
        return;
      }
      const assetList = FileEntry2AssetDataList(assets);
      setFileList(
        (sub[id]?.asset || [])
        .map((id) => {
          const asset = assetList.find(a => a.id === id);
          return asset ? {name: asset.name, path: asset.relativePath} : null;
        })
        .filter(item => item !== null) as {name: string; path: string}[]
      );

      setTicket(ticket);
      setTitle(ticket.title);
      setStatus(ticket.statusCode);
      setCategory(ticket.categories.join(', '));
      setPriority(ticket.priority);
      setProgress(ticket.progress?.toString() ?? null);
      setDueDate(ticket.dueDate ? new Date(ticket.dueDate) : null);
      setDescription(ticket.description);
      setAssetIds(sub[id]?.asset || []);
      setAsset(assets);
    });
  }, []);

  useEffect(() => {
    console.log("Ticket list updated:", _ticketList);
  },[_ticketList]);

  if (!ticket || !asset) {
    return <div>Loading...</div>;
  }

  const HandleUpdate = async () => {
    const updatedTicket: TicketData = {
      ...ticket,
      title: _title,
      statusCode: _status,
      categories: _category.split(',').map(cat => cat.trim()),
      priority: _priority,
      progress: _progress ? parseInt(_progress) : undefined,
      dueDate: _dueDate ? _dueDate : undefined,
      description: _description,
    };
    const sub: PostTicketSubData = {
      tickets: [],
      assets: _assetIds
    }

    try{
      Promise.all([
        putTicketData(updatedTicket),
        window.electronAPI.postTicketSub(ticket.id, sub),
      ]);
      window.location.href = CONST.FRONT.PAGES.TICKET.path;
    }
    catch(err) {
      console.error("Failed to update ticket:", err);
    }
  }
  const HandleDelete = async () => {
    try{
      await deleteTicketData([ticket.id]);
      window.location.href = CONST.FRONT.PAGES.TICKET.path;
    }
    catch(err) {
      console.error("Failed to delete ticket:", err);
    }
  }

  const validateForm = (): boolean => {
    if (!_title ) return false;
    // 変更がない場合は更新ボタンを無効化
    if (ticket.title === _title
      && ticket.statusCode === _status
      && ticket.categories.join(', ') === _category
      && ticket.priority === _priority
      && ticket.progress?.toString() === _progress
      && (ticket.dueDate ? new Date(ticket.dueDate).toISOString() : null) === (_dueDate ? _dueDate.toISOString() : null)
      && ticket.description === _description
    ) {
      return false;
    }
    return true;
  };

  return (
    <div>
      <Form
        id={ticket.id}
        created={ticket.created}
        updated={ticket.updated}
        title={[_title, setTitle]}
        status={[_status, setStatus]}
        category={[_category, setCategory]}
        priority={[_priority, setPriority]}
        progressRate={[_progress, setProgress]}
        dueDate={[_dueDate, setDueDate]}
        description={[_description, setDescription]}
        fileList={fileList}
        ticketList={_ticketList}
      >
        <div className="flex w-80 gap-4 text-white text-xl">
          <button className="bg-blue-500  px-6 py-2 rounded disabled:opacity-50" onClick={HandleUpdate} disabled={!validateForm()}>更新</button>
          <button className="bg-red-500 px-6 py-2 rounded" onClick={HandleDelete}>削除</button>
        </div>
      </Form>
      
      <TicketListModal tickets={[_ticketList, setTicketList]} />
      <AssetListModal asset={asset} assetIds={[_assetIds, setAssetIds]} />
    </div>
  );
}

export default TicketDetail;
