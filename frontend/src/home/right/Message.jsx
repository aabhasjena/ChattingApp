// Message.jsx
import React from "react";

export default function Message({ text, from = "them" }) {
  const isMe = from === "me";

  return (
    <div
      className={`flex ${isMe ? "justify-end" : "justify-start"} items-end`}
    >
      <div
        className={`max-w-[62%] break-words px-4 py-2 rounded-xl relative
          ${isMe ? "bg-[#00c2ff] text-black rounded-br-none" : "bg-[#0f1720] text-white rounded-bl-none"}`}
      >
        <div className="text-sm">{text}</div>

        {/* small triangular tail using pseudo-like element built with an extra span */}
        <span
          className={`absolute bottom-0 ${isMe ? "-right-2" : "-left-2"} w-0 h-0`}
          style={
            isMe
              ? { borderLeft: "8px solid #00c2ff", borderTop: "8px solid transparent", transform: "translateY(50%)" }
              : { borderRight: "8px solid #0f1720", borderTop: "8px solid transparent", transform: "translateY(50%)" }
          }
        />
      </div>
    </div>
  );
}
