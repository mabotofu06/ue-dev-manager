
import { Request, Response } from 'express';
import { ticketClient } from '../../client/ticket';
import type { TicketData } from '../../../src/_interfaces/data';

export const PostTicket = async (req: Request, res: Response) => {
  try {
    const token = req.headers.token as string;
    const taskListId = req.params.taskListId as string;
    const ticketData = req.body as TicketData;
    if (!token || !taskListId || !ticketData) {
      res.status(400).send('Missing token, taskListId, or ticketData');
      return;
    }

    await ticketClient.postTicketData(token, taskListId, ticketData);
    res.send({ status: "OK" });
  } catch (err) {
    res.status(500).send('Error posting ticket data');
  }
};