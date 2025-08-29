import axios from "axios";
import {
  getAccessToken,
  removeAccessToken,
  setAccessToken,
} from "./token.service";
import api from "./api.service";

export const signup = async (name, email, password) => {
  const res = await axios.post("/auth/signup", { name, email, password });
  if (res.status != 200) return { ok: false, message: res.data.message };

  setAccessToken(res.data.accessToken);

  return { ok: true };
};
export const signupPro = async (name, email, password, code) => {
  const res = await axios.post(`/auth/signup/${code}`, {
    name,
    email,
    password,
  });
  if (res.status != 200) return { ok: false, message: res.data.message };

  setAccessToken(res.data.accessToken);

  return { ok: true };
};

export const login = async (email, password) => {
  const res = await axios.post("/auth/login", { email, password });
  if (res.status != 200) return { ok: false, message: res.data.message };

  setAccessToken(res.data.accessToken);

  return { ok: true };
};

export const verify = async () => {
  const token = getAccessToken();

  const res = await axios.get("/protected/verify", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status != 200) return { ok: false, message: res.data.message };

  return { ok: true, data: res.data };
};

export const logout = async () => {
  const res = await api.get("/logout");
  if (res.status != 200) return { ok: false, message: res.data.message };

  setAccessToken(null);
  removeAccessToken();

  return { ok: true, message: "logout success" };
};
