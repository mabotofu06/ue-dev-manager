import type { TicketData, TicketAbsData } from "../_interfaces/data";
import type { SecretData } from "../_interfaces/data";
import { getLocalStorage, getTokenData, STORAGE_KEYS } from "../_constants/storage";
import CONST from "../_constants/def";

const fetchToBff = async (endpoint: string, options: RequestInit = {}): Promise<any> => {
  const url = `http://localhost:3001${endpoint}`;
  const response = await fetch(url,{
    headers: {
      'Content-Type': 'application/json',
      'token': getTokenData()?.acc?.token || '',
    },
    ...options
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }
  return response.json();
};

export const getSecretData = async (): Promise<SecretData> => {
  return fetchToBff(CONST.BFF.API.GET_JSON_SECRET.path, {
    method: CONST.BFF.API.GET_JSON_SECRET.method,
  });
};

export const getProjectSetting = async (): Promise<any> => {
  return fetchToBff(CONST.BFF.API.GET_JSON_SETTING_PROJECT.path, {
    method: CONST.BFF.API.GET_JSON_SETTING_PROJECT.method,
  });
};

export const getTaskListId = async (): Promise<string> => {
  const res = await fetchToBff(CONST.BFF.API.GET_TASKLIST_ID.path, {
    method: CONST.BFF.API.GET_TASKLIST_ID.method,
  });
  return res.id;
};

export const getTicketAbsList = async (taskIdList: string[]): Promise<TicketAbsData[]> => {
  const taskListId = getLocalStorage(STORAGE_KEYS.TASK_LIST_ID);
  return await fetchToBff(`/ticket/${taskListId}/absList?ticketId=${taskIdList.join(',')}`, {
    method: 'GET',
  });
};

export const getTicketList = async (): Promise<TicketData[]> => {
  const taskListId = getLocalStorage(STORAGE_KEYS.TASK_LIST_ID) ?? "";
  return fetchToBff(CONST.BFF.API.GET_TICKET_LIST(taskListId).path, {
    method: CONST.BFF.API.GET_TICKET_LIST(taskListId).method,
  });
};

export const getTicket = async (taskId: string): Promise<TicketData> => {
  const taskListId = getLocalStorage(STORAGE_KEYS.TASK_LIST_ID) ?? "";
  const DEF = CONST.BFF.API.GET_TICKET_DETAIL(taskListId, taskId);
  return fetchToBff(DEF.path, {
    method: DEF.method,
  });
};

/** チケット新規登録 */
export const postTicket = async (data: TicketData): Promise<void> => {
  const taskListId = getLocalStorage(STORAGE_KEYS.TASK_LIST_ID) ?? "";
  const DEF = CONST.BFF.API.CREATE_TICKET(taskListId);
  await fetchToBff(DEF.path, {
    method: DEF.method,
    body: JSON.stringify(data),
  });
};
// チケット更新
export const putTicketData = async (data: TicketData): Promise<any> => {
  const taskListId = getLocalStorage(STORAGE_KEYS.TASK_LIST_ID) ?? "";
  const DEF = CONST.BFF.API.UPDATE_TICKET(taskListId);
  return fetchToBff(DEF.path, {
    method: DEF.method,
    body: JSON.stringify(data)
  });
};
// チケット削除
export const deleteTicketData = async (taskIdList: string[]): Promise<void> => {
  const taskListId = getLocalStorage(STORAGE_KEYS.TASK_LIST_ID) ?? "";
  const DEF = CONST.BFF.API.DELETE_TICKET(taskListId);
  await fetchToBff(`${DEF.path}?idList=${taskIdList.join(',')}`, {
    method: DEF.method,
  });
};