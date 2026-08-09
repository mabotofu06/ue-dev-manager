export interface TokenData {
    acc: {token: string, exp: Date};
    rfl: {token: string, exp: Date};
}

export interface SecretData {
    client_id: string;
    client_secret: string;
    scope: string;
    redirect_uri: string;
    auth_uri: string;
    token_uri: string;
}

export interface TicketAbsData {
    id: string;
    title: string;
}

export interface TicketData {
    id: string;
    title: string;
    description: string;
    statusCode: string;
    progress?: number;
    priority: number;
    categories: string[];
    created: Date;
    updated: Date;
    dueDate?: Date;
}

export interface AssetData {
	id: string;
	name: string;
	notes: string;
	type: string;
	relativePath: string;
	exist: boolean;
}