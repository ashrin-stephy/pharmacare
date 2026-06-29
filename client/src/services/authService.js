import api from "./api.js";

export const login = (credentials) => {
  const payload = {
    ...credentials,
    email: credentials.email?.trim().toLowerCase(),
  };
  return api.post('/auth/login', payload).then((res) => res.data);
};

export const register = (payload) => {
  const normalizedPayload = {
    ...payload,
    email: payload.email?.trim().toLowerCase(),
  };
  return api.post('/auth/register', normalizedPayload).then((res) => res.data);
};

export const getProfile = () =>
  api.get("/users/profile").then((res) => res.data);

export const updateProfile = (payload) =>
  api.put("/auth/profile", payload).then((res) => res.data);

export const changePassword = (payload) =>
  api.post("/auth/change-password", payload).then((res) => res.data);

export const forgotPassword = (payload) =>
  api.post("/auth/forgot-password", payload).then((res) => res.data);

export const resetPassword = (payload) =>
  api.post("/auth/reset-password", payload).then((res) => res.data);