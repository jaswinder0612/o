import { DownloadRequest } from "../types/download";
import api from "./axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const downloadVideo = async (payload: DownloadRequest) => {
  const response = await api.post(`${API_URL}/download`, payload);
  return response.data;
};