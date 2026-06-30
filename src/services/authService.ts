import api from "../api/client";

interface LoginData {
  username: string;
  password: string;
}

export const login = async (data: LoginData) => {
  const response = await api.post(
    "/auth/login",
    data
  );

  return response.data;
};