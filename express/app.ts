import express from 'express';
import { GetTicketAbsList } from './api/ticket/getAbsList';
import cors from 'cors';
import { secretJsonClient } from './client/json/secret';
import { googleClient } from './client/google';
import { projectSettingJsonClient } from './client/json/projectSetting';
import { GetTicketList } from './api/ticket/getList';
import { GetTicketDetail } from './api/ticket/getDetail';
import { PostTicket } from './api/ticket/postTicket';
import { PutTicket } from './api/ticket/putTicket';
import { DeleteTicket } from './api/ticket/deleteTicket';
import { GetProjectSetting } from './api/json/getProjectSetting';


const app = express();
app.use(express.json());
app.use(cors());

app.listen(3001, () => {
  console.log('Server is running on port 3001');
});

app.get('/json/secret', async (req, res) => {
  try {
    const secretData = await secretJsonClient.read();
    res.send(secretData);
  } catch (err) {
    res.status(500).send('Error reading secret data');
  }
});

/** プロジェクト設定取得 */
app.get('/json/setting/project', GetProjectSetting);

app.get('/tasklist/id', async (req, res) => {
  try {
    console.log('Received request for task list ID');
    const token = req.headers.token as string;
    if (!token) {
      res.status(400).send('Missing token');
      return;
    }
    const setting = await projectSettingJsonClient.read();
    if (setting.ticket.tasklist.id ?? "" !== "") {
      res.send({ id: setting.ticket.tasklist.id });
      return;
    }
    // タスクリストIDが設定されていない場合、タスクリストタイトルからIDを取得する
    if(setting.ticket.tasklist.title ?? "" === "") {
      res.status(500).send('Task list title is not defined in settings');
      return;
    }
    const taskListId = await googleClient.getTaskListId(token, setting.ticket.tasklist.title);
    res.send({ id: taskListId });
  } catch (err) {
    res.status(500).send('Error getting task list ID');
  }
});

/** チケットデータ一覧取得 */
app.get('/ticket/:taskListId/list', GetTicketList);
app.get('/ticket/:taskListId/absList', GetTicketAbsList);
/** チケットデータ詳細取得 */
app.get('/ticket/:taskListId/:taskId', GetTicketDetail);
/** チケットデータ登録 */
app.post('/ticket/:taskListId', PostTicket);
/** チケットデータ更新 */
app.put('/ticket/:taskListId', PutTicket);
/** チケットデータ削除 */
app.delete('/ticket/:taskListId', DeleteTicket);