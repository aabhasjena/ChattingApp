// Type.jsx
import React, { useState } from "react";
import { IoSend } from "react-icons/io5";

export default function Type({ onSend = () => {} }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  };

  return (
    <form onSubmit={submit} className="flex items-center gap-3">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="text"
        placeholder="Type a message"
        className="flex-1 bg-[#0a0f14] border border-gray-800 rounded-lg px-4 py-3 text-sm placeholder-gray-400 outline-none focus:ring-0"
      />
      <button
        type="submit"
        aria-label="Send"
        className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white transition"
      >
        <IoSend />
      </button>
    </form>
  );
}
