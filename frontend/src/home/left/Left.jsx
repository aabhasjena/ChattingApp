// Left.jsx
import React from "react";
import Search from "./Search";
import Users from "./Users";

export default function Left() {
  return (
    <aside className="w-80 bg-[#070707] text-white flex flex-col h-screen border-r border-black/40">
      {/* Header */}
      <header className="px-4 py-4 border-b border-black/30">
        <h1 className="font-bold text-2xl">Chats</h1>
      </header>

      {/* Search */}
      <div className="px-4 py-3">
        <Search />
      </div>

      <hr className="border-black/20" />

      {/* Scrollable users area (flex-1) */}
      <div className="flex-1 overflow-hidden">
        <Users />
      </div>
    </aside>
  );
}
