import API from "./api";

export const signup = (userData) =>
    API.post("/auth/signup", userData);

export const login = (userData) =>
    API.post("/auth/login", userData);