// User.jsx
import React from "react";

export default function User({ user, active = false, onClick = () => {} }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4 px-4 py-3 cursor-pointer transition-colors duration-150
        ${active ? "bg-[#122033]" : "hover:bg-slate-900/60"}`}
    >
      <div className="relative flex-shrink-0">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <span
          className="absolute right-0 top-0 w-3 h-3 rounded-full ring-2 ring-[#070707]"
          style={{ backgroundColor: "#00d1a3" }}
        />
      </div>

      <div className="min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold truncate">{user.name}</h3>
        </div>
        <div className="text-xs text-slate-300 truncate">{user.email}</div>
      </div>
    </div>
  );
}
