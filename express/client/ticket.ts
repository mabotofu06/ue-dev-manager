import CONST from "../../src/_constants/def";
import { ReqGTask } from "../../src/_constants/interface";
import type { Task } from "../../src/_interfaces/google";
import type { TicketAbsData, TicketData } from "../../src/_interfaces/data";
import { AuthError } from "../../src/_error/error";
import { TicketJsonItem } from "../../src/_interfaces/json";
import { ticketFileClient } from "./file";
import { googleClient } from "./google";
import { ticketJsonClient } from "./json/ticket";

class TicketClient {
  async getTicketAbsListData(token: string, taskListId: string, taskIdList: string[]): Promise<TicketAbsData[]> {
    if(taskIdList.length === 0) return [];

		const req = Promise.all(
			taskIdList.map((taskId) => {
				return googleClient.getTask(token, taskListId, taskId);
			})
		);

    try{
      const tasks = await req;
      return tasks
				.map((task: Task | null) => {
					return {
						id: task?.id || "",
						title: task?.title || ""
					}
				});
    } catch (err) {
      if(err instanceof AuthError) throw new AuthError('アクセストークンが無効でした'); // 認証エラーはそのまま投げる
        console.error('Error getting ticket list data:', err);
        return [];
      }
  }

  async getTicketListData(token: string, taskListId: string): Promise<TicketData[]> {
    const req = Promise.all([
      ticketFileClient.readFile(),
      googleClient.getTasks(token, taskListId)
    ]);

    try{
      const [ticketInfo, tasks] = await req;
        return tasks.map((task: Task) => {
          const info: TicketJsonItem | undefined = ticketInfo[task.id] ?? undefined;
            return {
              id: task.id,
              title: task.title,
              description: task.notes || "",
              statusCode: info?.statusCode || CONST.STATUS.TODO.code,
              progress: info?.progress || 0,
              priority: info?.priority || 0,
              categories: [],
              created: info?.created ? new Date(info.created) : new Date(),
              updated: task.updated,
              dueDate: task.due,
            };
        });

    } catch (err) {
      if(err instanceof AuthError) throw new AuthError('アクセストークンが無効でした'); // 認証エラーはそのまま投げる
        console.error('Error getting ticket list data:', err);
        return [];
      }
  }

  async getTicketData(token: string, taskListId: string, ticketId: string): Promise<TicketData | null> {
    try {
      const [ticketInfo, task] = await Promise.all([
        ticketFileClient.readFile(),
        googleClient.getTask(token, taskListId, ticketId)
      ]);

      if (!task) return null;
      const info: TicketJsonItem | undefined = ticketInfo[task.id] ?? undefined;
      return {
        id: task.id,
        title: task.title,
        statusCode: info?.statusCode || CONST.STATUS.TODO.code,
        progress: info?.progress || 0,
        priority: info?.priority || 0,
        categories: [],
        description: task.notes || "",
        created: info?.created ? new Date(info.created) : new Date(),
        updated: task.updated,
        dueDate: task.due,
      };
    } catch (err) {
      console.error('Error getting ticket data:', err);
      return null;
    }
  }

  /** チケット新規登録 */
  async postTicketData(token: string, taskListId: string, ticketData: TicketData): Promise<void> {
    // チケット登録済か確認
    const id = ticketData.id;
    const exist = await ticketJsonClient.exist(id);
    if(exist) {
      throw new Error('Ticket with this ID already exists');
    }

    try {
      // Google Tasksに登録
      const reqData: ReqGTask = this.createReqGTask(ticketData);
      const res = await googleClient.insertTask(token, taskListId, reqData);
      if(!res?.id) {
        throw new Error('Failed to insert task to Google Tasks');
      }
      console.log('Inserted task to Google Tasks:', res);
      // Google Tasksから返却されたIDをチケットデータに反映
      ticketData.id = res.id;
    } catch (err) {
      console.error('Error inserting task to Google Tasks:', err);
      throw new Error('Error inserting task to Google Tasks');
    }

    try {
      // ファイルに書き込み
      await ticketJsonClient.write(ticketData);
    } catch (err) {
      console.error('Error writing ticket data:', err);
      throw new Error('Error writing ticket data');
    }
  }

  /** チケット更新 */
  async putTicketData(token: string, taskListId: string, ticketData: TicketData): Promise<void> {
    // チケット登録済か確認
    const id = ticketData.id;
    // const exist = await ticketJsonClient.exist(id);
    // if(!exist) {
    //     throw new Error('Ticket with this ID does not exist');
    // }
    // Google Tasksに更新
    try {
      const reqData: ReqGTask = this.createReqGTask(ticketData);
      await googleClient.updateTask(token, taskListId, reqData.id, reqData);
    } catch (err) {
      console.error('Error updating task in Google Tasks:', err);
      throw new Error('Error updating task in Google Tasks');
    }

    try {
      // ファイルに書き込み
      await ticketJsonClient.write(ticketData);
    } catch (err) {
      console.error('Error writing ticket data:', err);
      throw new Error('Error writing ticket data');
    }
  }

  /** チケット削除 */
  async deleteTicketData(token: string, taskListId: string, idList: string[]): Promise<void> {
    // Google Tasksから削除
    try {
      await Promise.all(idList.map(id => googleClient.deleteTask(token, taskListId, id)));
    } catch (err) {
      console.error('Error deleting tasks from Google Tasks:', err);
      throw new Error('Error deleting tasks from Google Tasks');
    }
    // ファイルから削除
    try {
      await Promise.all(idList.map(id => ticketJsonClient.delete(id)));
    } catch (err) {
      console.error('Error deleting tasks from ticket JSON:', err);
      throw new Error('Error deleting tasks from ticket JSON');
    }
  }

  createReqGTask(ticketData: TicketData): ReqGTask {
    return {
      id: ticketData.id,
      etag: '',
      title: ticketData.title,
      notes: ticketData.description,
      status: ticketData.statusCode === CONST.STATUS.DONE.code ? 'completed' : 'needsAction',
      due: ticketData.dueDate ? new Date(ticketData.dueDate).toISOString() : undefined,
    };
  }
}

export const ticketClient = new TicketClient();