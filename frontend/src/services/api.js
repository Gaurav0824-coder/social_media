import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export const register = async (userData) =>
  (await api.post("/auth/register", userData)).data;
export const login = async (userData) =>
  (await api.post("/auth/login", userData)).data;

export const createPost = async (formData) =>
  (
    await api.post("/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
  ).data;

export const getFeed = async () => (await api.get("/posts")).data;
export const toggleLike = async (postId) =>
  (await api.put(`/posts/${postId}/like`)).data;
export const addComment = async (postId, text) =>
  (await api.put(`/posts/${postId}/comment`, { text })).data;

export const getUserProfile = async (username) =>
  (await api.get(`/users/${username}`)).data;

export default api;
