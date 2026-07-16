"use client";

import { useState } from "react";
import Hero from "./components/home/Hero";
import Platforms from "./components/home/Platform";
import VideoResultCard from "./components/home/VideoResultCard";

export default function Home() {
  const [url, setUrl] = useState("");
  const [showCard, setShowCard] = useState(false);

  return (
     <main className="flex flex-col items-center">
      <Hero
        onSearch={(enteredUrl) => {
          setUrl(enteredUrl);
          setShowCard(true);
        }}
      />

      <Platforms />
       {showCard && <VideoResultCard url={url} />}
  </main>
  );
}