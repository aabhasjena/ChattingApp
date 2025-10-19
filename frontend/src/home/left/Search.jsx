// Search.jsx
import React from "react";
import { FaSearch } from "react-icons/fa";

function Search() {
  return (
    <form className="w-full" onSubmit={(e) => e.preventDefault()}>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 w-full bg-[#0d0d0d] border border-gray-700 rounded-lg px-3 py-2 focus-within:border-slate-400 transition-colors">
          <FaSearch className="text-gray-400 text-sm" />
          <input
            type="search"
            placeholder="Search"
            className="bg-transparent outline-none text-sm text-gray-200 w-full placeholder-gray-400"
          />
        </div>

        <button
          type="submit"
          aria-label="Search"
          className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 duration-200"
        >
          <FaSearch className="text-sm text-gray-200" />
        </button>
      </div>
    </form>
  );
}

export default Search;
