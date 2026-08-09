
import { Request, Response } from 'express';
import { ticketClient } from '../../client/ticket';

export const DeleteTicket = async (req: Request, res: Response) => {
  try {
    const token = req.headers.token as string;
    const taskListId = req.params.taskListId as string;
    const taskIds = req.query.idList as string;
    if (!token || !taskListId || !taskIds) {
      res.status(400).send('Missing token, taskListId, or idList');
      return;
    }

    await ticketClient.deleteTicketData(token, taskListId, taskIds.split(','));
    res.send({ status: "OK" });
  } catch (err) {
    res.status(500).send('Error deleting ticket data');
  }
};