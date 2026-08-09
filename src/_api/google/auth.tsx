import { AuthError } from "../../_error/error";
import { getLocalSecret, getLocalStorage, getTokenData, isValidAccessToken, isValidRefreshToken, setLocalStorage, STORAGE_KEYS } from "../../_constants/storage";
import { TokenData } from "../../_interfaces/data";
import CONST from "../../_constants/def";

export const redirectGAuth = async (waitSec: number = 1): Promise<void> => {
  const secretInfo = await getLocalSecret();
  if(!secretInfo) {
    throw new AuthError("シークレット情報が取得できません");
  }

  const authUrl = secretInfo.auth_uri
    + `?client_id=${secretInfo.client_id}`
    + `&redirect_uri=${secretInfo.redirect_uri}`
    + `&response_type=code`
    + `&scope=${encodeURIComponent(secretInfo.scope)}`
    + `&access_type=offline`
    + `&prompt=consent`;

  console.log('Google認証先へリダイレクトします:', authUrl);
  setTimeout(()=>{
    window.location.href = authUrl;
  }, waitSec * 1000);
}

export const initToken = async (code: string): Promise<void> => {
  const secretInfo = await getLocalSecret();
  if(!secretInfo) {
    throw new AuthError("シークレット情報が取得できません");
  }

  const params
    = `code=${code}`
    + `&client_id=${secretInfo.client_id}`
    + `&client_secret=${secretInfo.client_secret}`
    + `&redirect_uri=${secretInfo.redirect_uri}`
    + `&grant_type=authorization_code`;

  console.log(`Googleへ次の内容でアクセストークンを要求します: ${params}`);

  const response = await fetch(secretInfo.token_uri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded'},
    body: params,
  });
  const data = await response.json();
  console.log('Access Token Response:', data);

  if (!data.access_token) {
    throw new AuthError(`アクセストークンの取得に失敗しました: ${data.error_description || data.error || '不明なエラー'}`);
  }
  const now = new Date();
  const tokenData: TokenData = {
    acc: {
      token: data.access_token,
      exp: new Date(now.getTime() + data.expires_in * 1000)
    },
    rfl: {
      token: data.refresh_token,
      exp: new Date(now.getTime() + data.refresh_token_expires_in * 1000)
    },
  };

  setLocalStorage(STORAGE_KEYS.TOKEN, JSON.stringify(tokenData));
};

export const refreshToken = async (): Promise<void> => {
  const secretInfo = await getLocalSecret();
  if(!secretInfo) {
    throw new AuthError("シークレット情報が取得できません");
  }
  const tokenData = getTokenData() as TokenData | null;
  if(!tokenData) {
    throw new AuthError("トークン情報が取得できません。再認証が必要です。");
  }
  if(isValidAccessToken()) {
    console.log('アクセストークンは有効です。リフレッシュは不要です。');
    return;
  }
  if(!isValidRefreshToken()) {
    throw new AuthError("リフレッシュトークンが無効です。再認証が必要です。");
  }
  const params
    = `refresh_token=${tokenData?.rfl?.token || ''}`
    + `&client_id=${secretInfo.client_id}`
    + `&client_secret=${secretInfo.client_secret}`
    + `&grant_type=refresh_token`;

  console.log(`Googleへ次の内容でアクセストークンを要求します: ${params}`);

  const response = await fetch(secretInfo.token_uri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded'},
    body: params,
  });
  const data = await response.json();
  console.log('Access Token Response:', data);

  if (!data.access_token) {
    throw new AuthError(`アクセストークンの取得に失敗しました: ${data.error_description || data.error || '不明なエラー'}`);
  }
  const now = new Date();
  tokenData.acc = {
    token: data.access_token,
    exp: new Date(now.getTime() + data.expires_in * 1000)
  };
  setLocalStorage(STORAGE_KEYS.TOKEN, JSON.stringify(tokenData));
}