
import { Request, Response } from 'express';
import { ticketClient } from '../../client/ticket';

export const GetTicketDetail = async (req: Request, res: Response) => {
  try {
    const token = req.headers.token as string;
    const { taskListId, taskId } = req.params;
    if (!token || !taskListId || !taskId) {
      res.status(400).send('Missing token, taskListId, or taskId');
      return;
    }

    const ticket = await ticketClient.getTicketData(token, taskListId, taskId);

    res.send(ticket);
  } catch (err) {
    res.status(500).send('Error reading ticket data');
  }
};