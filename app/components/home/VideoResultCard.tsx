"use client";

import { useState } from "react";
import { downloadVideo } from "@/app/services/download.service";
import Image from "next/image";

type Props = {
  url: string;
};

export default function VideoResultCard({ url }: Props) {
  const [quality, setQuality] = useState("720");
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setLoading(true);
      const response = await downloadVideo({
        url,
        quality,
      });

      console.log(response);
      alert("Download request sent successfully!");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
     <section className="py-16 w-[1215px]">
    <div className="!rounded-[20px] liquid-glass  mx-auto flex overflow-hidden rounded-3xl border border-white/20 bg-white/40">
      <img
        src="/images/song.jpg"
        alt="thumbnail"
        className="h-[225px] w-[400px] object-cover"
      />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-lg font-semibold">
           Lyrical | Tum Ho Toh Song | Saiyaara | Ahaan, Aneet | Vishal Mishra, Hansika Pareek | Raj Shekhar
          </h3>

          <p className="mt-3 text-sm text-gray-500">
            Duration : 5:19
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