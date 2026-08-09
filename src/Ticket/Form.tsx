import React, { useEffect } from "react";
import CONST from "../_constants/def";
import { PropsValue } from "../_interfaces/type";
import AdditionalInfo from "./AdditionalInfo";
import { TicketAbsData } from "../_interfaces/data";

interface Props {
  children?: React.ReactElement[] | React.ReactElement,
  id?: string,
  created?: Date,
  updated?: Date,
  title: PropsValue<string>,
  status: PropsValue<string>,
  category: PropsValue<string>,
  priority: PropsValue<number>,
  progressRate: PropsValue<string|null>,
  dueDate: PropsValue<Date|null>,
  description: PropsValue<string>,
  fileList: {name: string; path: string}[],
  ticketList: TicketAbsData[],
}

// タスク詳細
function Form(props: Props) {
  const [_title, setTitle] = props.title;
  const [_status, setStatus] = props.status;
  const [_category, setCategory] = props.category;
  const [_priority, setPriority] = props.priority;
  const [_progressRate, setProgressRate] = props.progressRate;
  const [_dueDate, setDueDate] = props.dueDate;
  const [_description, setDescription] = props.description;

  const CATEGORIES = [
    'プロトタイプ',
    'デザイン',
    'サウンド',
    'システム',
    'UI',
    '開発',
    'テスト',
    'リリース'
  ];

  useEffect(() => {
    if (_status !== CONST.STATUS.IN_PROGRESS.code) {
      setProgressRate(null);
    }
  }, [_status]);

  return (
    <div className="form p-4 gap-4 h-screen">
      <div className="flex w-full justify-between items-center mb-2">
        <div className="pr-4 w-full">
          {(props.id && props.updated && props.created) ? (
            <div className="header flex justify-between text-sm text-gray-500 mb-4">
              <div>ID: {props.id}</div>
              <div className="flex gap-4">
                <div>作成日: {new Date(props.created).toLocaleString()}</div>
                <div>更新日: {new Date(props.updated).toLocaleString()}</div>
              </div>
            </div>
          ) : null}
          <div className="title text-2xl font-bold">
            <input type="text"
              className="border-b bg-slate-800 text-slate-100 w-full p-2 rounded"
              placeholder="チケットタイトル"
              value={_title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
        </div>
        {props.children}
      </div>

      <div className="flex">
        <div className="detail text-lg w-[1000px] ms-5 pr-4 border-r">
          <div className="flex space-y-2 text-xl gap-8 mb-4">
            <div className="flex items-center">
              <span className="w-[120px] mr-4">ステータス:</span>
              <select
                className="bg-slate-800 text-slate-100 rounded p-2 w-[150px]"
                value={_status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {Object.values(CONST.STATUS).map(status => (
                  <option key={status.code} value={status.code}>{status.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center">
              <span className="w-[80px] mr-4">進捗率:</span>
              <input
                className="bg-slate-800 text-slate-100 rounded disabled:opacity-30 p-2 w-[150px]"
                placeholder="進捗率"
                value={_progressRate !== null ? _progressRate : ''}
                onChange={(e) => setProgressRate(e.target.value !== '' ? e.target.value : null)}
                disabled={_status !== CONST.STATUS.IN_PROGRESS.code}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 mb-4">
            <span className="w-26 mr-4">優先度:</span>
            <select
              className="bg-slate-800 text-slate-100 rounded p-2 w-40"
              value={_priority}
              onChange={(e) => setPriority(Number(e.target.value))}
            >
              {Object.values(CONST.PRIORITY).map(priority => (
                <option key={priority.code} value={priority.code}>{priority.label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-8 mb-4">
            <span className="w-26 mr-4">期日:</span>
            <input type="date"
              className="bg-slate-800 text-slate-100 p-2 rounded"
              placeholder="期限日"
              value={_dueDate ? _dueDate.toISOString().split('T')[0] : ''}
              onChange={(e) => setDueDate(e.target.value ? new Date(e.target.value) : null)}
            />
          </div>

          <div className="flex flex-col text-xl mb-5">
            <span className="mb-3">カテゴリ</span>
            <div className="ml-10">
              {_category.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {_category.split(',').map((cat, index) => (
                    <span key={index} className="bg-slate-700 text-slate-100 px-2 py-1 rounded">{cat}</span>
                  ))}
                </div>
                )
                : (<span>なし</span>)
              }
            </div>
          </div>

          <textarea
            className="text-base bg-slate-800 text-slate-100 w-full h-[600px] p-2 mt-4 mb-4 rounded"
            placeholder="チケット内容"
            value={_description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <AdditionalInfo
          fileList={props.fileList}
          ticketList={props.ticketList}
        />
      </div>


    </div>
  );
}

export default Form;
