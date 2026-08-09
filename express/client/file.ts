import path from 'path';
import fs from 'fs';
import type { TicketJson } from '../../src/_interfaces/json';
const { readFile, writeFile } = fs.promises;

const TICKET_FILE_PATH = path.join(process.cwd(), 'public', 'ticket.json');
const SECRET_FILE_PATH = path.join(process.cwd(), 'public', 'secret.json');

export class FileClient<T> {
    private filePath: string;
    constructor(filePath: string) {
        this.filePath = filePath;
    }

    public async readFile(): Promise<T> {
        try{
            const data = await readFile(this.filePath, 'utf8');
            return JSON.parse(data) as T;
        } catch (err) {
            throw new Error(`Error reading file: ${this.filePath}`);
        }
    }

    public async writeFile(data: T): Promise<void> {
        try{
            await writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf8');
        } catch (err) {
            throw new Error(`Error writing file: ${this.filePath}`);
        }
    }
}

export const ticketFileClient = new FileClient<TicketJson>(TICKET_FILE_PATH);
export const secretFileClient = new FileClient<any>(SECRET_FILE_PATH);