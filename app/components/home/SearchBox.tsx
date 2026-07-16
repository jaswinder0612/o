"use client";

import { useState } from "react";

type Props = {
  onSearch: (url: string) => void;
};

export default function SearchBox({ onSearch }: Props) {
  const [url, setUrl] = useState("");

  const handleSearch = () => {
    if (!url.trim()) {
      alert("Please enter a URL");
      return;
    }
    onSearch(url);
  };

  return (
    <div className="liquid-glass !p-0 mx-auto flex h-[60px] w-[640px] items-center rounded-full">
      <input
      id="serach"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste URL..."
        className="flex-1 bg-transparent px-4 outline-none"
      />
      {/* {url.trim() && ( */}
        <button className="rounded-[30px] h-[60px] bg-[#58BCFF] px-6 py-2 text-white font-medium hover:bg-[#42B2FF] disabled:opacity-70 " onClick={handleSearch}>Search</button>
      {/* )} */}
    </div>
  );
}