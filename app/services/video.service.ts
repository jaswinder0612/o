import axios from "axios";

export const getVideoInfo = async (data: {
  url: string;
  quality: string;
}) => {
  const response = await axios.post(
    "https://32cb-106-51-221-231.ngrok-free.app/video-info",
    data
  );

  return response.data;
};