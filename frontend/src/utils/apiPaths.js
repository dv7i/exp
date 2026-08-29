export const API_PATHS = {
  AUTH: {
    LOGIN: "/api/v1/auth/login",
    REGISTER: "/api/v1/auth/register",
    GET_USER_INFO: "/api/v1/auth/getUser",
    UPLOAD_IMAGE: "/api/v1/auth/upload-image",
  },
  DASHBOARD: {
    GET_DATA: "/api/v1/dashboard",
  },
  INCOME: {
    ADD: "/api/v1/income/add",
    GET_ALL: "/api/v1/income/get",
    DELETE: (id) => `/api/v1/income/${id}`,
    DOWNLOAD_EXCEL: "/api/v1/income/downloadexcel",
  },
  EXPENSE: {
    ADD: "/api/v1/expense/add",
    GET_ALL: "/api/v1/expense/get",
    DELETE: (id) => `/api/v1/expense/${id}`,
    DOWNLOAD_EXCEL: "/api/v1/expense/downloadexcel",
  },
};
