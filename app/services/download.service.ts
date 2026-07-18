import { DownloadRequest } from "../types/download";
import api from "./axios";

export const downloadVideo = async (payload: DownloadRequest) => {
  const response = await api.post("https://32cb-106-51-221-231.ngrok-free.app/download", payload);
  return response.data;
};