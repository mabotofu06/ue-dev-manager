import { projectSettingJsonClient } from '../../client/json/projectSetting';
import type { Request, Response } from 'express';

export const GetProjectSetting = async (req: Request, res: Response) => {
    try {
        const setting = await projectSettingJsonClient.read();
        res.send(setting);
    } catch (err) {
        res.status(500).send('Error reading project setting');
    }
};