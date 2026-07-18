"use client";

import { useState } from "react";

type Props = {
  onSearch: (url: string) => void;
};

export default function SearchBox() {
  const [url, setUrl] = useState("");

  const handleSearch = () => {
    console.log('hii',url)
    //  do the api call here

  };
  const onChangeText = (e: any) => {
    setUrl(e.target.value);
  };
  return (
    <form className="search-form" onSubmit={handleSearch}>
      <input
        id="serach"
        aria-label="Video URL"
        placeholder="Paste URL..."
        type="url"
        onChange={onChangeText}
      />

      <button type="submit">Search</button>
    </form>
  );
}
