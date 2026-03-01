import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem("refresh_token");

      if (refreshToken) {
        try {
          const { data } = await api.post("/auth/refresh", {
            refresh_token: refreshToken,
          });

          const newAccessToken = data.session.access_token;

          localStorage.setItem("access_token", newAccessToken);

          error.config.headers.Authorization = `Bearer ${newAccessToken}`;

          return api(error.config);
        } catch (refreshError) {
          localStorage.clear();
          window.location.href = "/login";
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
