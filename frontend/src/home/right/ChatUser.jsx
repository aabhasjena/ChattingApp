// ChatUser.jsx
import React from "react";

export default function ChatUser() {
  return (
    <div className="flex items-center gap-4 px-6 py-5">
      <div className="relative">
        <img
          src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
          alt="avatar"
          className="w-14 h-14 rounded-full object-cover"
        />
        <span
          className="absolute right-0 top-0 w-3 h-3 rounded-full ring-2 ring-[#06121a]"
          style={{ backgroundColor: "#00d1a3" }}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold">Aabhas Jena</h2>
        <div className="text-sm text-slate-300">Online</div>
      </div>
    </div>
  );
}
