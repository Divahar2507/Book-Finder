import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if(query.trim() !== "") onSearch(query);
  };

  const handleKeyPress = (e) => {
    if(e.key === "Enter") handleSearch();
  };

  return (
    <div className="flex justify-center my-6">
      <input
        type="text"
        placeholder="Search books..."
        className="w-80 px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyPress}
      />
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
