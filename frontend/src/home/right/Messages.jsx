// Messages.jsx
import React, { useEffect, useRef } from "react";
import Message from "./Message";

export default function Messages({ messages = [] }) {
  const ref = useRef(null);

  // auto-scroll to bottom when messages change
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={ref} className="space-y-4">
      {messages.map((m) => (
        <Message key={m.id} text={m.text} from={m.from} />
      ))}
      {/* extra spacer so last message isn't hidden under input bar */}
      <div style={{ height: 8 }} />
    </div>
  );
}
