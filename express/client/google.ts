import { ReqGTask } from "../../src/_constants/interface";
import type { Task } from "../../src/_interfaces/google";
import { AuthError } from "../../src/_error/error";

const TASK_LIST_API_URL = 'https://tasks.googleapis.com/tasks/v1/users/@me/lists';
const TASKS_API_URL = (id: string) => `https://tasks.googleapis.com/tasks/v1/lists/${id}/tasks?maxResults=100&showHidden=true`;
const TASK_API_URL = (taskListId: string, taskId: string) => `https://tasks.googleapis.com/tasks/v1/lists/${taskListId}/tasks/${taskId}`;

class GoogleClient {
    public async getTaskListId(token: string, title: string): Promise<string> {
        try{
            const res = await fetch(TASK_LIST_API_URL, {
                    method: 'GET',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            if(res.status === 401) {
                throw new AuthError("アクセストークンが無効でした");
            }
            const data = await res.json();
            if(data.error) {
                throw new Error(`Error fetching task lists: ${data.error.message}`);
            }
            const id = data.items.find((item: any) => item.title === title)?.id;
            if (!id) {
                throw new Error(`Task list "${title}" not found.`);
            }
            return id;
        }
        catch(err) {
            console.error(err);
            if(err instanceof AuthError) throw err;
            throw new Error(`Error fetching task list ID: ${err instanceof Error ? err.message : String(err)}`);
        }
    }

    public async getTasks( token: string, taskListId: string): Promise<Task[]> {
        try {
            const res = await fetch(TASKS_API_URL(taskListId), {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if(res.status === 401) {
                throw new AuthError("アクセストークンが無効でした");
            }

            const data = await res.json();
            if(data.error) {
                throw new Error(`Error fetching tasks: ${data.error.message}`);
            }
            return data?.items || [];
        }
        catch(err) {
            console.error(err);
            if(err instanceof AuthError) throw err;
            throw new Error(`Error fetching tasks: ${err instanceof Error ? err.message : String(err)}`);
        }
    }
    public async getTask(token: string, taskListId: string, taskId: string): Promise<Task | null> {
        try {
            const res = await fetch(TASK_API_URL(taskListId, taskId), {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if(res.status === 401) {
                throw new AuthError("アクセストークンが無効でした");
            }
            const data = await res.json();
            if(data.error) {
                throw new Error(`Error fetching task: ${data.error.message}`);
            }
            return data;
        }
        catch(err) {
            console.error(err);
            if(err instanceof AuthError) throw err;
            throw new Error(`Error fetching task: ${err instanceof Error ? err.message : String(err)}`);
        }
    }

    public async insertTask(token: string, taskListId: string, taskData: ReqGTask): Promise<ReqGTask> {
        try {
            const res = await fetch(TASKS_API_URL(taskListId), {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });
            if(res.status === 401) {
                throw new AuthError("アクセストークンが無効でした");
            }
            const data = await res.json();
            if(data.error) {
                throw new Error(`Error inserting task: ${data.error.message}`);
            }
            return data;
        } catch (err) {
            if(err instanceof AuthError) throw err;
            throw new Error(`Error inserting task: ${err instanceof Error ? err.message : String(err)}`);
        }
    }

    public async updateTask(token: string, taskListId: string, taskId: string, taskData: ReqGTask): Promise<ReqGTask> {
        try {
            const res = await fetch(TASK_API_URL(taskListId, taskId), {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });
            if(res.status === 401) {
                throw new AuthError("アクセストークンが無効でした");
            }
            const data = await res.json();
            if(data.error) {
                throw new Error(`Error updating task: ${data.error.message}`);
            }
            return data;
        } catch (err) {
            if(err instanceof AuthError) throw err;
            throw new Error(`Error updating task: ${err instanceof Error ? err.message : String(err)}`);
        }
    }

    public async deleteTask(token: string, taskListId: string, taskId: string): Promise<void> {
        try{
            const res = await fetch(TASK_API_URL(taskListId, taskId), {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if(res.status === 401) {
                throw new AuthError("アクセストークンが無効でした");
            }
        }
        catch(err) {
            if(err instanceof AuthError) throw err;
            throw new Error(`Error deleting task: ${err instanceof Error ? err.message : String(err)}`);
        }
    }
}

export const googleClient = new GoogleClient();