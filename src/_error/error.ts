export const ERROR_CODES = {
    AUTH_ERROR: 'L0001',
    TOKEN_ERROR: 'L0002',
    NETWORK_ERROR: 'S0001',
    UNKNOWN_ERROR: 'N0000',
};

class CustomError extends Error {
    public errorCode: string;

    constructor(message: string, errorCode: string) {
        super(message);
        this.errorCode = errorCode;
    }
}


export const handleError = (error: unknown): void => {
    if (error instanceof CustomError) {
        console.error(`Custom Error [${error.errorCode}]: ${error.message}`);
    } else {
        console.error('Unknown Error:', error);
    }
};

export class AuthError extends CustomError {
    constructor(message: string = "認証エラーが発生しました") {
        super('認証エラー: '+ message, ERROR_CODES.AUTH_ERROR);
    }
}