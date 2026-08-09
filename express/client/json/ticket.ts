import { ticketFileClient } from "../file";
import type { TicketData } from "../../../src/_interfaces/data";
import type { TicketJson, TicketJsonItem } from "../../../src/_interfaces/json";

class TicketJsonClient {
    /** データ存在チェック */
    public async exist(id: string): Promise<boolean> {
        const tickets = await ticketFileClient.readFile();
        return !!tickets[id];
    }
    /** データ読取 */
    public async read(): Promise<TicketJson> {
        try {
            return await ticketFileClient.readFile();
        }
        catch (err) {
            throw new Error('Error reading ticket data');
        }
    }
    /** データ書込 */
    public async write(data: TicketData): Promise<TicketJson> {
        try {
            let tickets = await ticketFileClient.readFile();
            const newData: TicketJsonItem = {
                    statusCode: data.statusCode,
                    progress: data.progress,
                    created: new Date(data.created).toISOString(),
                    priority: data.priority,
                    categories: [],
                };

            if(!tickets[data.id]){
                tickets = {
                    ...tickets,
                    [data.id]: newData
                };
            }
            else {
                tickets[data.id] = newData;
            }

            await ticketFileClient.writeFile(tickets);
            return tickets;
        }
        catch (err) {
            throw new Error('Error writing ticket data: ' + err);
        }
    }
    /** データ削除 */
    public async delete(id: string): Promise<TicketJsonItem | null> {
        try {
            const tickets = await ticketFileClient.readFile();
            const res = tickets[id] ?? null;
            if (res) {
                delete tickets[id];
                await ticketFileClient.writeFile(tickets);
            }
            return res;
        }
        catch (err) {
            throw new Error('Error deleting ticket data: ' + err);
        }
    }
}

export const ticketJsonClient = new TicketJsonClient();