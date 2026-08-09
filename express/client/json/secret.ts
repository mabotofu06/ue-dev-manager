import path from 'path';
import { FileClient } from "../file";
import type { SecretData } from "../../../src/_interfaces/data";
import type { SecretJson } from "../../../src/_interfaces/json";

const FILE_PATH = path.join(process.cwd(), 'public', 'secret.json');

class SecretJsonClient {
    private client: FileClient<SecretJson>;
    constructor() {
        this.client = new FileClient<SecretJson>(FILE_PATH);
    }

    public async read(): Promise<SecretData> {
        try {
            const data = await this.client.readFile();
            return {
                client_id: data.web.client_id,
                client_secret: data.web.client_secret,
                scope: data.web.scope,
                redirect_uri: data.web.redirect_uris[0] ?? '',
                auth_uri: data.web.auth_uri,
                token_uri: data.web.token_uri,
            };
        } catch (err) {
            throw new Error('Error reading secret data');
        }
    }
    public async write(info: any): Promise<any> {
        try {
            const data = await this.client.readFile();
            // TODO：後々変更可能に

            return data;
        }
        catch (err) {
            throw new Error('Error writing secret data');
        }
    }
}

export const secretJsonClient = new SecretJsonClient();