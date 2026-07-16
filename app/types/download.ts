export interface DownloadRequest {
  url: string;
  quality: string;
}

export interface DownloadResponse {
  success: boolean;
  message: string;
  data: any;
}