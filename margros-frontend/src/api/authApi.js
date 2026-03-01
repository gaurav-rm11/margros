import api from "./axios";

// USER SIGNUP
export const signupUser = (data) => {
  return api.post("/auth/signup", data);
};

// USER LOGIN
export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

// USER LOGOUT
export const logoutUser = () => {
  return api.post("/auth/logout");
};

// GET CURRENT USER
export const getCurrentUser = () => {
  return api.get("/auth/me");
};

// ADMIN LOGIN
export const loginAdmin = (data) => {
  return api.post("/admin/login", data);
};
