"use client";

import { useState } from "react";
import { downloadVideo } from "@/app/services/download.service";
import { VideoInfo } from "@/app/types/videocard";
import { getVideoInfo } from "@/app/services/video.service";
import { useEffect } from "react";

export default function SearchBox() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [quality, setQuality] = useState("720");
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [loadingInfo, setLoadingInfo] = useState(false);
  const [loadingDownload, setLoadingDownload] = useState(false);
  const [status, setStatus] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url) return;

    try {
      setLoadingInfo(true);

      const data = await getVideoInfo({
        url,
        quality,
      });

      setVideoInfo(data);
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
      console.log("WebSocket Error", err);
    };

    ws.onclose = () => {
      console.log("WebSocket closed");
    };
  };


  useEffect(() => {
    if (!url) return;

    fetchVideoInfo();
  }, [url, quality]);

  return (
    <>
      {/* Search Form */}
      <form className="search-form" onSubmit={handleSearch}>
        <input
          id="serach"
          aria-label="Video URL"
          placeholder="Paste URL..."
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Video Card */}
         {videoInfo && (<section id="videocard" aria-label="Video" className="result-panel">
        {/* Left Side */}
        {videoInfo?.thumbnail_file ? (
          <img
            src={videoInfo.thumbnail_file}
            alt={videoInfo.title}
            className="result-thumb"
          />
        ) : (
          <div className="placeholder-thumb">
            🎵
          </div>
        )}

        {/* Right Side */}
        <div className="result-copy">
          <h2>{videoInfo?.title || "Tum Ho To"}</h2>

          <p className="result-meta">
            {/* {videoInfo?.artist || "Unknown Artist"} */}
          </p>

          <div className="result-stats">
            <span>
              <strong>Duration</strong> {videoInfo?.duration || "--"}
            </span>
            <span>
              {/* <strong>Views</strong> */}
            </span>
          </div>

          <div className="result-actions">
            <button onClick={handleDownload} disabled={loading}>
              {loading ? "Downloading..." : "Download"}
            </button>

            <div className="format-select">
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value)}
              >
                <option value="144">MP4 144p</option>
                <option value="240">MP4 240p</option>
                <option value="360">MP4 360p</option>
                <option value="480">MP4 480p</option>
                <option value="720">MP4 720p</option>
                <option value="1080">MP4 1080p</option>
              </select>
            </div>

            <div className="format-select">
              <select>
                <option>MP3 Audio</option>
                <option>MP4 Video</option>
              </select>
            </div>
          </div>

          {status && (
            <p
              style={{
                marginTop: "10px",
                fontSize: "12px",
                color: "#4e6072",
              }}
            >
              {status}
            </p>
          )}
        </div>
      </section>
       )}
    </>
  );
}
