// Right.jsx
import React, { useState } from "react";
import ChatUser from "./ChatUser";
import Messages from "./Messages";
import Type from "./Type";

export default function Right() {
  // demo messages in state so Type can append
  const [messages, setMessages] = useState([
    { id: 1, text: "It's insulting!", from: "them" },
    { id: 2, text: "Calm down, Anakin.", from: "me" },
    { id: 3, text: "It's insulting!", from: "them" }
  ]);

  const handleSend = (text) => {
    if (!text || !text.trim()) return;
    setMessages((m) => [
      ...m,
      { id: Date.now(), text: text.trim(), from: "me" }
    ]);
  };

  return (
    <div className="flex-1 bg-[#06121a] text-white flex flex-col h-screen">
      {/* Header (sticky) */}
      <div className="sticky top-0 z-10 bg-[#06121a]">
        <ChatUser />
      </div>
<hr></hr>
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-5">
        <Messages messages={messages} />
      </div>

      {/* Input (sticky bottom) */}
      <div className="sticky bottom-0 z-20 bg-[#06121a] border-t border-black/30 px-6 py-4">
        <Type onSend={handleSend} />
      </div>
    </div>
  );
}
