import axios from "axios";
import summaryapi from "../common/Summaryapi";

const Axios = axios.create({
    baseURL: summaryapi.baseurl,
    withCredentials: true,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

const refreshAxios = axios.create({
    baseURL: summaryapi.baseurl,
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach(({ resolve, reject }) => {
        if (error) reject(error);
        else resolve(token);
    });
    failedQueue = [];
};

const clearTokensAndRedirect = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    window.location.href = "/login";
};

Axios.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("accessToken");
        if (accessToken) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

Axios.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config || {};

        // 🛡️ Safe guard
        if (!error.response || error.response.status !== 401 || originalRequest._retry) {
            return Promise.reject(error);
        }

        const refreshToken = localStorage.getItem("refreshToken");

        if (!refreshToken) {
            clearTokensAndRedirect();
            return Promise.reject(error);
        }

        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            }).then((token) => {
                originalRequest.headers = originalRequest.headers || {};
                originalRequest.headers.Authorization = `Bearer ${token}`;
                return Axios(originalRequest);
            });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
            const response = await refreshAxios({
                method: summaryapi.refresh_token.method,
                url: summaryapi.refresh_token.url,
                headers: {
                    Authorization: `Bearer ${refreshToken}`,
                },
            });

            const newAccessToken =
                response.data?.accessToken || response.data?.data?.accessToken;
            const newRefreshToken =
                response.data?.refreshToken || response.data?.data?.refreshToken;

            if (!newAccessToken) throw new Error("Token refresh failed");

            localStorage.setItem("accessToken", newAccessToken);
            if (newRefreshToken) {
                localStorage.setItem("refreshToken", newRefreshToken);
            }

            processQueue(null, newAccessToken);

            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            return Axios(originalRequest);

        } catch (refreshError) {
            processQueue(refreshError, null);
            clearTokensAndRedirect();
            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    }
);

export default Axios;