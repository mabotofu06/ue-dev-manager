const CONST = {
    APP_NAME: "UnrealEngine Dev Manager",
    STATUS: {
        TODO        : {code: "0", label: "To Do"},
        PENDING     : {code: "1", label: "Pending"},
        IN_PROGRESS : {code: "2", label: "In Progress"},
        DONE        : {code: "3", label: "Done"}
    },
    PRIORITY: {
        LOW     : {code: 0, label: "低"},
        MEDIUM  : {code: 1, label: "中"},
        HIGH    : {code: 2, label: "高"},
    },
    FRONT: {
        PAGES: {
            TOP: {path: "/", label: "Top"},
            LOGIN: {path: "/auth/login", label: "Login"},
            REDIRECT: {path: "/auth/redirect", label: "Redirect"},
            REFLESH: {path: "/auth/reflesh", label: "Reflesh"},
            TICKET: {path: "/ticket", label: "Ticket List"},
            TICKET_DETAIL: {path: "/tickets/detail", label: "Ticket Detail"},
            TICKET_CREATE: {path: "/ticket/create", label: "Create Ticket"},
            ASSETS: {path: "/assets", label: "Assets"},
            SETTING: {path: "/settings", label: "Setting"},
        }
    },
    BFF: {
        API: {
            GET_JSON_SECRET: {
                path: "/json/secret",
                method: "GET"
            },
            GET_JSON_SETTING_PROJECT: {
                path: "/json/setting/project",
                method: "GET"
            },
            GET_JSON_SETTING_GLOBAL: {
                path: "/json/setting/global",
                method: "GET"
            },
            GET_TASKLIST_ID: {
                path: "/tasklist/id",
                method: "GET"
            },
            GET_TICKET_LIST: (tasklist_id: string) => ({
                path: `/ticket/${tasklist_id}/list`,
                method: "GET"}),
            GET_TICKET_DETAIL: (tasklist_id: string, id: string) => ({
                path: `/ticket/${tasklist_id}/${id}`,
                method: "GET"
            }),
            CREATE_TICKET: (tasklist_id: string) => ({
                path: `/ticket/${tasklist_id}`,
                method: "POST"
            }),
            UPDATE_TICKET: (tasklist_id: string) => ({
                path: `/ticket/${tasklist_id}`,
                method: "PUT"
            }),
            DELETE_TICKET: (tasklist_id: string) => ({
                path: `/ticket/${tasklist_id}`,
                method: "DELETE"
            }),
        }
    }
};

export const STATUSES = Object.values(CONST.STATUS);
export const PRIORITIES = Object.values(CONST.PRIORITY);

export default CONST;