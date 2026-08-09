import { TicketSubJson } from "../../src/_interfaces/json";
import { readTicketSubJson } from "../_composables/file/ticketSub";

export const readTicketSub = async (_: Electron.IpcMainInvokeEvent): Promise<TicketSubJson> => {
  try {
    return await readTicketSubJson();
  } catch (error) {
    console.error('Failed to read ticket sub:', error);
    throw error;
  }
};

