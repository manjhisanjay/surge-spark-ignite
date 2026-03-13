export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  POST_AUTH_SIGNUP: () => API_BASE_URL + "/api/auth/signup",
  POST_PRODUCTS_SEO-OPTIMIZE: () => API_BASE_URL + "/api/products/seo-optimize",
  POST_PRODUCTS_EXPORT-CSV: () => API_BASE_URL + "/api/products/export-csv",
  GET_USERS_ME: () => API_BASE_URL + "/api/users/me",
  POST_SUBSCRIPTION_CHECKOUT: () => API_BASE_URL + "/api/subscription/checkout",
  GET_ADMIN_USERS: () => API_BASE_URL + "/api/admin/users",
  GET_ADMIN_ANALYTICS: () => API_BASE_URL + "/api/admin/analytics"
};
