import { useEffect } from "react";
import { useState } from "react";
import { ProjectSettingJson } from "../_interfaces/json";
import { CustomInput } from "../Common/CustomInput";
import { getLocalProjectSetting } from "../_constants/storage";

function Page() {
  const [projectSetting, setProjectSetting] = useState<ProjectSettingJson | null>(null);

	useEffect(()=>{
    getLocalProjectSetting().then((res: ProjectSettingJson | null) => {
      console.log("Project Setting:", res);
      // res.project.path = "";
      // res.project.uproject = "";
      setProjectSetting(res);
    }).catch((err) => {
      console.error("Error fetching project setting:", err);
    });
  }, []);

  const handleUprojectSelect = async () => {
    if(!projectSetting) return;

		const uprojectPath = await window.electronAPI.selectUproject();
    if (!uprojectPath) return;

		console.log("Selected uproject path:", uprojectPath);
    const path = uprojectPath.substring(0, uprojectPath.lastIndexOf("\\"));
    const uproject = uprojectPath.substring(uprojectPath.lastIndexOf("\\") + 1);
    setProjectSetting({
      ...projectSetting,
      project: {
        ...projectSetting.project,
        path,
        uproject,
      },
    });
  }

  const handleFolderSelect = async () => {
    if(!projectSetting) return;

		const folderPath = await window.electronAPI.selectFolder();
    if (!folderPath) return;

		console.log("Selected folder path:", folderPath);
  }

  if (!projectSetting) {
    return <div>Loading...</div>;
  }

  return (
  <div className="flex flex-col min-w-screen min-h-screen bg-slate-900 text-slate-100 p-4">
    <div className="flex flex-col justify-start gap-4 mb-10">
      <h4 className="text-xl font-bold w-full border-b">プロジェクト設定</h4>
      <div className="flex flex-col ml-10 w-full flex gap-4 text-xl">
	      <div>
          <span className="mr-4">プロジェクト名:</span>
          <CustomInput
            className="p-3 w-[300px] rounded-lg"
            placeholder="プロジェクト名を入力"
            value={projectSetting.project.title}
            onChange={(value) => {
              setProjectSetting({
                ...projectSetting,
                project: {
                  ...projectSetting.project,
                  title: value as string,
  							},
              });
            }}
          />
        </div>
 
        <div>
          <span>{
            (projectSetting.project.path === "" || projectSetting.project.uproject === "")
              ? "uprojectが選択されていません"
              :`${projectSetting.project.path}\\${projectSetting.project.uproject}`
            }</span>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded ml-4"
            onClick={handleUprojectSelect}
          >
            uprojectを選択
          </button>
        </div>
      </div>
    </div>

    <div className="flex flex-col justify-start gap-4 mb-10">
      <h4 className="text-xl font-bold w-full border-b">チケット設定</h4>
      <div className="flex flex-col gap-2 ml-5 mb-10">
        <h4 className="text-md font-bold w-full border-b">Googleタスクリスト</h4>
          <div className="flex flex-col ml-8 gap-2 text-xl">
            <div>
              <span className="text-md">タスクリストタイトル:</span>
                <CustomInput
                  className="p-3 w-[300px] rounded-lg ml-4"
                  value={projectSetting.ticket.tasklist.title}
                  onChange={() => {}}
                />
                    </div>
                    <span className="text-slate-400">
                        タスクリストID: {projectSetting.ticket.tasklist.id}
                    </span>
                    <button className="mt-5 w-56 bg-blue-500 text-white px-4 py-2 rounded">タスクリストを更新</button>
                </div>
            </div>

            <div className="flex flex-col gap-2 ml-5">
                <h4 className="text-md font-bold w-full border-b">チケット取得設定</h4>
                <div className="ml-8 flex gap-2 text-xl items-center">
                    <span>1度に取得するチケット数:</span>
                    <CustomInput
                        className="p-3 w-[100px] rounded-lg"
                        value={projectSetting.ticket.maxTaskCount}
                        placeholder="1度に取得するチケット数"
                        onChange={(value) => {
                            setProjectSetting({
                                ...projectSetting,
                                ticket: {
                                    ...projectSetting.ticket,
                                    maxTaskCount: value as number,
                                },
                            });
                        }}
                    />
                </div>
                <div className="ml-8 flex gap-2 text-xl items-center">
                    <span>期日の警告を出す最大日数:</span>
                    <CustomInput
                        className="p-3 w-[100px] rounded-lg ml-4"
                        value={projectSetting.ticket.dueDateLimit}
                        placeholder="期日の警告を出す最大日数"
                        onChange={(value) => {
                            setProjectSetting({
                                ...projectSetting,
                                ticket: {
                                    ...projectSetting.ticket,
                                    dueDateLimit: value as number,
                                },
                            });
                        }}
                    />
                </div>
            </div>

      <h4 className="ml-5 text-md font-bold w-full border-b mt-3">カテゴリー設定</h4>
      <div className="ml-8 flex gap-2">
        <input type="text" placeholder="カテゴリーID" />
        <input type="text" placeholder="カテゴリー名" />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">カテゴリーを追加</button>
      </div>
    </div>

    <div className="flex flex-col justify-start gap-4 mb-10">
      <h4 className="text-xl font-bold w-full border-b">アセット設定</h4>
      <div className="flex flex-col gap-2">
        <span className="text-md font-bold border-b ml-10">除外アセット</span>
				<ul className="ml-16 list-disc">
					{projectSetting.asset.excludes.map((folder, index) => (
						<li key={index}>{folder}</li>
					))}
				</ul>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded ml-10"
          onClick={handleFolderSelect}
        >
          フォルダを選択
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-md font-bold border-b ml-10">アセットファイルタイプ</span>
        <div className="ml-10 flex gap-2">
          <input type="text" placeholder="ファイルタイプ名" />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">ファイルタイプを追加</button>
        </div>
      </div>
    </div>
  </div>);

}

export default Page;