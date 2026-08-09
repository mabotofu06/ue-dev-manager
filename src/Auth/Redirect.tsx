import { useEffect } from "react";
import { initToken } from "../_api/google/auth";
import { getLocalStorage, setLocalStorage, STORAGE_KEYS } from "../_constants/storage";
import { getTaskListId } from "../_api/bff";

const Init = async (code: string) => {
  await initToken(code);
  if(getLocalStorage(STORAGE_KEYS.TASK_LIST_ID)) return;

	// タスクリストIDが未取得の場合、BFF経由で取得して保存
  const taskListId = await getTaskListId();
  console.log('タスクリストIDを取得しました:', taskListId);
  setLocalStorage(STORAGE_KEYS.TASK_LIST_ID, taskListId);
};

function Page(){
  const queryParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const code = queryParams.get('code') || '';

  useEffect(()=>{
    Init(code).then(()=>{
        window.location.href = '/';
        return ""
    }).catch((err)=>{
        console.error(err);
        alert('Google認証・初期化に失敗しました。コンソールを確認してください。');
    });
  },[]);

    return (<div>Google認証中...</div>);
}

export default Page;