import React, { useEffect } from 'react';
import Setting from './Setting/Setting';
import Page from './Asset/Page';
import TicketList from './Ticket/List';
import TicketDetail from './Ticket/Detail';
import Create from './Ticket/Create';
import Login from './Auth/Login';
import Redirect from './Auth/Redirect';
import { getLocalStorage, isValidAccessToken, isValidRefreshToken, STORAGE_KEYS } from './_constants/storage';
import type { TokenData } from './_interfaces/data';
import CONST from './_constants/def';
import Reflesh from './Auth/Reflesh';

const setHeader = (title: string) => {
  document.title = `${title} - ${CONST.APP_NAME}`;
}

function App() {
  const isAuthorized = isValidAccessToken();
  const isValidRefresh = isValidRefreshToken();
  const pathname = typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '/';
  const queryParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const redirectToTop = (): null => {
    window.location.href = CONST.FRONT.PAGES.TOP.path;
    return null;
  }

  useEffect(() => {
    if(isAuthorized) return;
    if(isValidRefresh) {
      if(pathname === CONST.FRONT.PAGES.LOGIN.path
      || pathname === CONST.FRONT.PAGES.REDIRECT.path
      || pathname === CONST.FRONT.PAGES.REFLESH.path){
        return;
      }
      window.location.href = CONST.FRONT.PAGES.REFLESH.path;
      return;
    }
    if(pathname === CONST.FRONT.PAGES.LOGIN.path
    || pathname === CONST.FRONT.PAGES.REDIRECT.path) {
      return;
    }
    window.location.href = CONST.FRONT.PAGES.LOGIN.path;
  }, []);

  switch(pathname) {
    case CONST.FRONT.PAGES.LOGIN.path:
      if(isAuthorized) return redirectToTop();
      setHeader(CONST.FRONT.PAGES.LOGIN.label);
      return <Login />;
    case CONST.FRONT.PAGES.REDIRECT.path:
      if(isAuthorized) return redirectToTop();
      setHeader(CONST.FRONT.PAGES.REDIRECT.label);
      return <Redirect />;
    case CONST.FRONT.PAGES.REFLESH.path:
      if(isAuthorized) return redirectToTop();
      setHeader(CONST.FRONT.PAGES.REFLESH.label);
      return <Reflesh />;
    case CONST.FRONT.PAGES.TOP.path:
      // TODO: 現状ticketのページへリダイレクト
      window.location.href = CONST.FRONT.PAGES.TICKET.path;
      return null;
    case CONST.FRONT.PAGES.TICKET.path:
      const id = queryParams.get('id') || '';
      if(id === ''){
        setHeader(CONST.FRONT.PAGES.TICKET.label);
        return <TicketList />;
      }
      else {
        setHeader(CONST.FRONT.PAGES.TICKET_DETAIL.label);
        return <TicketDetail id={id} />;
      }
    case CONST.FRONT.PAGES.TICKET_CREATE.path:
      setHeader(CONST.FRONT.PAGES.TICKET_CREATE.label);
      return <Create />;
    case CONST.FRONT.PAGES.ASSETS.path:
      setHeader(CONST.FRONT.PAGES.ASSETS.label);
      return <Page />;
    case CONST.FRONT.PAGES.SETTING.path:
      setHeader(CONST.FRONT.PAGES.SETTING.label);
      return <Setting />;
    default:
      return <div>Page not found</div>;
  }
}

export default App;
