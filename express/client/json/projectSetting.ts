import path from 'path';
import { FileClient } from "../file";
import type { ProjectSettingJson } from "../../../src/_interfaces/json";

const FILE_PATH = path.join(process.cwd(), 'public', 'setting', 'project.json');

class ProjectSettingJsonClient {
    private client: FileClient<ProjectSettingJson>;
    constructor() {
        this.client = new FileClient<ProjectSettingJson>(FILE_PATH);
    }

    public async read(): Promise<ProjectSettingJson> {
        console.log(`Reading setting data from: ${FILE_PATH}`);
        try {
            const data = await this.client.readFile();
            return data;
        } catch (err) {
            throw new Error('Error reading setting data');
        }
    }
    public async write(info: ProjectSettingJson): Promise<any> {
        try {
            const data = await this.client.readFile();
            // TODO：後々変更可能に

            return data;
        }
        catch (err) {
            throw new Error('Error writing setting data');
        }
    }
}

export const projectSettingJsonClient = new ProjectSettingJsonClient();