/** GoogleTaskリクエスト用 */
export interface ReqGTask {
    id: string;
    etag: string;
    title: string;
    notes?: string;
    status: "needsAction" | "completed";
    due?: string;
    completed?: string;
}

/** Ticket操作リクエスト用 */
export interface ReqTicket {
    id: string;
    title: string;
    description?: string;
    statusCode: string;
    dueDate?: Date;
}