import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
console.log("video", API_URL);


export const getVideoInfo = async (data: {
  url: string;
  quality: string;
}) => {
  const response = await axios.post(
    `${API_URL}/video-info`,
    data
  );

  return response.data;
};