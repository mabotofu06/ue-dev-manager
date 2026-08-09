export interface Category {
  [key: string]: {
    label: string;
  };
}

export interface ProjectSettingJson {
  project: {
    title: string;
    id: string;
    path: string; // Unreal Engineのuprojectファイルのパス
    uproject: string; // Unreal Engineのuprojectファイル名
  },
  ticket: {
    tasklist: {
      title: string;
      id: string;
    };
    maxTaskCount: number;
    category: Category;
    dueDateLimit: number;   //期日が迫っている警告を出す日前の最大値
	},
  asset: {
    excludes: string[];
    types: {
      [key: string]: {
        label: string;
        extensions: string[];
      };
    };
  };
}

export interface SecretJson {
  web: {
    client_id: string;
    client_secret: string;
    scope: string;
    redirect_uris: string[];
    auth_uri: string;
    token_uri: string;
  };
}

export interface TicketJsonItem {
  statusCode: string;
  priority: number;
  progress?: number;
  created: string;
  categories: string[];
  git?: {
    repository: string;
    branch: string;
    commit: string;
  };
}

export interface AssetMeta {
  name: string;
	notes: string;
  relativePath: string;
}

export interface TicketJson {
  [id: string]: TicketJsonItem;
}

export interface AssetJson {
  [id: string]: AssetMeta;
}

export interface TicketSubJson {
  [ticketId: string]: {
    ticket: string[];
    asset: string[]
  };
}