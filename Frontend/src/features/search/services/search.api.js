import axios from "axios";

const api = axios.create({
  baseURL: "",
  withCredentials: true,
});

export async function searchUsers(q) {
  const response = await api.get("/api/users/search", {
    params: { q },
  });

  return response.data;
}
