import { Search } from "lucide-react";
import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch(query);
    }
  };

  return (
    <div className="flex items-center border rounded-full py-2 px-4 shadow-sm hover:shadow-md transition cursor-pointer gap-3 w-full max-w-[400px]">
      <input
        type="text"
        placeholder="Search destinations..."
        className="flex-grow outline-none text-sm bg-transparent"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button 
        onClick={() => onSearch(query)}
        className="bg-[#FF5A5F] p-2 rounded-full text-white hover:bg-[#e34c51]"
      >
        <Search size={16} />
      </button>
    </div>
  );
};

export default SearchBar;