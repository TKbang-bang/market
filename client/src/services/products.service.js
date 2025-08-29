import api from "./api.service";

export const createProduct = async (data) => {
  const res = await api.post("/products", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  if (res.status != 201) return { ok: false, message: res.data.message };

  return { ok: true, message: res.data.message };
};
