import React from "react";
import CONST from "../_constants/def";
import { AttachBtn } from "../Common/Button";
import Form from "./Form";
import { TicketData } from "../_interfaces/data";
import { postTicket } from "../_api/bff";

function Page() {
  const [title, setTitle] = React.useState<string>('');
  const [status, setStatus] = React.useState<string>(CONST.STATUS.TODO.code);
  const [category, setCategory] = React.useState<string>('');
  const [priority, setPriority] = React.useState<number>(0);
  const [progress, setProgress] = React.useState<string|null>(null);
  const [dueDate, setDueDate] = React.useState<Date | null>(null);
  const [description, setDescription] = React.useState<string>('');

  const handleSave = async () => {
    const ticketData: TicketData = {
      id: '', // 新しいチケットなのでIDは空
      title,
      priority,
      categories: [],
      statusCode: status,
      progress: Number(progress) || undefined,
      dueDate: dueDate ?? undefined,
      description,
      created: new Date(),
      updated: new Date(),
    };

    // 保存処理をここに追加
    try {
      await postTicket(ticketData);
      console.log('保存成功:', ticketData);
      window.location.href = CONST.FRONT.PAGES.TICKET.path; // 保存後にチケット一覧ページにリダイレクト
    } catch (err) {
      console.error('保存失敗:', err);
    };
  };
  const isFormValid = ()=>{
    return title.trim() !== '' && description.trim() !== '';
  };

  return (
    <div className="min-h-screen p-6">
      <Form
        title={[title, setTitle]}
        status={[status, setStatus]}
        priority={[priority, setPriority]}
        progressRate={[progress, setProgress]}
        dueDate={[dueDate, setDueDate]}
        category={[category, setCategory]}
        description={[description, setDescription]}
        fileList={[]}
        ticketList={[]}
      />
      <div className="fixed bottom-4 right-4 mt-4">
        <AttachBtn label="保存" onClick={handleSave} disabled={!isFormValid()} />
      </div>
    </div>
  );
}

export default Page;
