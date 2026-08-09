import fs from 'fs';
import path from 'path';
import type { TicketJson } from '../../../src/_interfaces/json';

const FILE_PATH = path.join(process.cwd(), 'public', 'ticket.json');

export const readTicketMetadataJson = async (): Promise<TicketJson> => {
  try {
    if (!fs.existsSync(FILE_PATH)) return {};
    const data = await fs.promises.readFile(FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read ticket metadata JSON:", error);
    return {};
  }
}

export const writeTicketMetadataJson = async (data: TicketJson): Promise<void> => {
  try {
    await fs.promises.writeFile(FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error("Failed to write ticket metadata JSON:", error);
  }
};

