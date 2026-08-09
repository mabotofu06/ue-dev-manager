import fs from 'fs';
import path from 'path';
import type { TicketSubJson } from '../../../src/_interfaces/json';

const FILE_PATH = path.join(process.cwd(), 'public', 'metadata', 'ticket_sub.json');

export const readTicketSubJson = async (): Promise<TicketSubJson> => {
  try {
    if (!fs.existsSync(FILE_PATH)) return {};
    const data = await fs.promises.readFile(FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read ticket sub JSON:", error);
    return {};
  }
}

export const writeTicketSubJson = async (data: TicketSubJson): Promise<void> => {
  try {
    await fs.promises.writeFile(FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error("Failed to write ticket sub JSON:", error);
  }
};

