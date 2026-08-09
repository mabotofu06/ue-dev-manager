import { useEffect } from "react";
import { refreshToken } from "../_api/google/auth";

function Page(){
  useEffect(()=>{
	  console.log('Google認証先へリダイレクトします');
    refreshToken()
      .then(()=>{
        console.log('Google認証トークンのリフレッシュが完了しました。トップページへリダイレクトします。');
        window.location.href = '/';
      })
      .catch((err)=>{
        console.error(err);
        alert('Google認証ページへのリダイレクトに失敗しました。コンソールを確認してください。');
      });
  },[]);

  return (<div>
    Google認証トークン再発行中。
  </div>);
}

export default Page;