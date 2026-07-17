"use client";

import { useState } from "react";
import { downloadVideo } from "@/app/services/download.service";
import { VideoInfo } from "@/app/types/videocard";
import { getVideoInfo } from "@/app/services/video.service";
import { useEffect } from "react";

type Props = {
  url: string;
};

export default function VideoResultCard({ url }: Props) {
  const [quality, setQuality] = useState("720");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [loadingInfo, setLoadingInfo] = useState(false);

  const connectDownloadWebSocket = (jobId: string) => {
    const ws = new WebSocket(
      `ws://127.0.0.1:8005/download/${jobId}/ws`
    );

    ws.onopen = () => {
      console.log("WebSocket connected");
    };
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.status === "downloading") {
        setStatus(data.message);
      }

      if (data.status === "success") {
        setStatus("Completed");
        window.location.href = data.url;
        ws.close();
      }

      if (data.status === "failed") {
        setStatus("Failed");
        ws.close();
      }
    };

    ws.onerror = (err) => {
      console.error("WebSocket Error", err);
    };

    ws.onclose = () => {
      console.log("WebSocket closed");
    };
  };

  const fetchVideoInfo = async () => {
    try {
      setLoadingInfo(true);

      const data = await getVideoInfo({
        url,
        quality,
      });

      setVideoInfo(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingInfo(false);
    }
  };

  const handleDownload = async () => {
    try {
      setLoading(true);
      const response = await downloadVideo({
        url,
        quality,
      });

      console.log(response);

      // response should contain job_id
      connectDownloadWebSocket(response.job_id);

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // const handleDownload = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await downloadVideo({
  //       url,
  //       quality,
  //     });

  //     console.log(response);
  //     alert("Download request sent successfully!");
  //   } catch (err) {
  //     console.error(err);
  //     alert("Something went wrong");
  //   } finally {
  //     setLoading(false);
  //   }
  // };


  useEffect(() => {
    if (!url) return;

    fetchVideoInfo();
  }, [url, quality]);

  return (
    <section className="py-16 w-[1215px]">
      <div className="!rounded-[20px] glass-ui  mx-auto flex overflow-hidden rounded-3xl border border-white/20 bg-white/40">
        <img
          src={videoInfo?.thumbnail_file || "/images/song.jpg"}
          alt={videoInfo?.title}
          className="h-[225px] w-[400px] object-cover"
        />
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <h3 className="text-lg font-semibold">
                {videoInfo?.title}
            </h3>

            <p className="mt-3 text-sm text-gray-500">
               Duration: {videoInfo?.duration}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDownload}
              disabled={loading}
              className="rounded-xl bg-[#58BCFF] px-6 py-2 text-white"
            >
              {loading ? "Downloading..." : "Download"}
            </button>
            <p>{status}</p>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="rounded-xl border px-4 py-2"
            >
              <option value="144">144p</option>
              <option value="240">240p</option>
              <option value="360">360p</option>
              <option value="480">480p</option>
              <option value="720">720p</option>
              <option value="1080">1080p</option>
            </select>

            <select className="rounded-xl border px-4 py-2">
              <option>MP3 Audio</option>
              <option>MP4 Video</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}