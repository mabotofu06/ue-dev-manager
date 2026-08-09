import type { SecretData, TokenData } from "../_interfaces/data";
import { getProjectSetting, getSecretData } from "../_api/bff";
import { ProjectSettingJson } from "../_interfaces/json";

export const STORAGE_KEYS = {
    TOKEN: 'gtoken',
    SECRET: 'secret',
    TASK_LIST_ID: 'tlid',
    PROJECT_SETTING: 'project_setting',
}

export const setLocalStorage = (key: string, value: string): void => {
    if(!window || !window.localStorage) return;
    window.localStorage.setItem(key, value);
}

export const getLocalStorage = (key: string): string | null => {
    if(!window || !window.localStorage) return null;
    return window.localStorage.getItem(key);
}

export const getTokenData = (): TokenData | null => {
  const token = getLocalStorage(STORAGE_KEYS.TOKEN);
  return token ? JSON.parse(token) : null;
};

export const isValidAccessToken = (): boolean => {
  const token = getTokenData();
	const expireDate = new Date(token?.acc?.exp ?? "invalid");
  return token?.acc?.token !== ""
		&& Number.isNaN(expireDate.getTime()) === false
		&& expireDate.getTime() > Date.now();
};

export const isValidRefreshToken = (): boolean => {
	const token = getTokenData();
	const expireDate = new Date(token?.rfl?.exp ?? "invalid");
	return token?.rfl?.token !== ""
		&& Number.isNaN(expireDate.getTime()) === false
		&& expireDate.getTime() > Date.now();
};

export const clearLocalStorage = (): void => {
    if(!window || !window.localStorage) return;
    Object.values(STORAGE_KEYS).forEach(key => {
        window.localStorage.removeItem(key);
    });
}

export const initSecret = async (): Promise<void> => {
    const data = await getSecretData()
    console.log('シークレット情報:', data);
    const client_id = data.client_id ?? '';
    const secret = data.client_secret ?? '';
    const scope = data.scope ?? '';
    const redirect_uri = encodeURIComponent(data.redirect_uri ?? '');
    const auth_uri = data.auth_uri ?? '';
    const token_uri = data.token_uri ?? '';

    if(client_id === '' || secret === '' || scope === '' || redirect_uri === '' || auth_uri === '' || token_uri === '') {
        throw new Error('シークレット情報初期化に失敗しました');
    }

    const secretData = {
        client_id,
        client_secret: secret,
        scope,
        redirect_uri,
        auth_uri,
        token_uri,
    };
    setLocalStorage(STORAGE_KEYS.SECRET, JSON.stringify(secretData));
}

export const initProjectSetting = async (): Promise<void> => {
    const setting: ProjectSettingJson = await getProjectSetting();
    setLocalStorage(STORAGE_KEYS.PROJECT_SETTING, JSON.stringify(setting));
}

export const getLocalSecret = async (): Promise<SecretData | null> => {
    let secret = getLocalStorage(STORAGE_KEYS.SECRET);
    if(!secret) {
        await initSecret();
        secret = getLocalStorage(STORAGE_KEYS.SECRET);
    }
    return secret ? JSON.parse(secret) : null;
}

export const getLocalProjectSetting = async (): Promise<ProjectSettingJson | null> => {
    let setting = getLocalStorage(STORAGE_KEYS.PROJECT_SETTING);
    if(!setting) {
        await initProjectSetting();
        setting = getLocalStorage(STORAGE_KEYS.PROJECT_SETTING);
    }
    return setting ? JSON.parse(setting) : null;
}