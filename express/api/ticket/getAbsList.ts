
import { Request, Response } from 'express';
import { AuthError } from '../../../src/_error/error';
import { ticketClient } from '../../client/ticket';

export const GetTicketAbsList = async (req: Request, res: Response) => {
  try {
    const token = req.headers.token as string;
    const taskListId = req.params.taskListId as string;
    const ticketIds = (req.params.ticketId as string).split(','); // Assuming ticketIds are sent as a comma-separated string
    if (!token || !taskListId) {
      res.status(400).send('Missing token or taskListId');
      return;
    }

    const tickets = await ticketClient.getTicketAbsListData(token, taskListId, ticketIds );

    res.send(tickets);
  } catch (err) {
    console.error('Error reading ticket data:', err);

    if(err instanceof AuthError) {
      res.status(401).send('Unauthorized: Invalid token');
    } else {
      res.status(500).send('Error reading ticket data');
    }
  }
};