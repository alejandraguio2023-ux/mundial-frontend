import api from "../api/client";

export const getMatches = async () => {
  const response = await api.get("/matches");
  return response.data;
};