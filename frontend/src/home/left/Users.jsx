// Users.jsx
import React, { useState, useMemo } from "react";
import User from "./User";

const makeUsers = (n = 12) =>
  new Array(n).fill(0).map((_, i) => ({
    id: i + 1,
    name: "Aabhas",
    email: "aabhasjena2003@gmail.com",
    avatar: "https://img.daisyui.com/images/profile/demo/gordon@192.webp",
  }));

export default function Users() {
  const users = useMemo(() => makeUsers(12), []);
  const [activeId, setActiveId] = useState(1);

  const activeUser = users.find((u) => u.id === activeId) || users[0];

  return (
    <div className="flex flex-col h-full">
      {/* scrollable list */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-1">
        {users.map((u) => (
          <User
            key={u.id}
            user={u}
            active={u.id === activeId}
            onClick={() => setActiveId(u.id)}
          />
        ))}
        {/* add bottom padding so last item isn't hidden under bottom bar */}
        <div style={{ height: 88 }} />
      </div>

      {/* bottom bar (separate from scroller) */}
      <div className="bg-[#111315] border-t border-black/30 px-3 py-3 flex items-center gap-3">
        <img
          src={activeUser.avatar}
          alt={activeUser.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold truncate">{activeUser.name}</div>
          <div className="text-xs text-slate-300 truncate">{activeUser.email}</div>
        </div>
        <button className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-sm">
          Open
        </button>
      </div>
    </div>
  );
}
