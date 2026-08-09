import { useEffect } from "react";
import { redirectGAuth } from "../_api/google/auth";

function Page(){
    useEffect(()=>{
        console.log('Google認証先へリダイレクトします');
        redirectGAuth(3)
        .then(()=>{})
        .catch((err)=>{
            console.error(err);
            alert('Google認証ページへのリダイレクトに失敗しました。コンソールを確認してください。');
        });
    },[]);

    return (<div>
        3秒後にGoogle認証ページにリダイレクトします。
    </div>);
}

export default Page;