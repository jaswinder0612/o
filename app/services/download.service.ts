import { DownloadRequest } from "../types/download";
import api from "./axios";

export const downloadVideo = async (payload: DownloadRequest) => {
  const response = await api.post("/download", payload);

  return response.data;
};