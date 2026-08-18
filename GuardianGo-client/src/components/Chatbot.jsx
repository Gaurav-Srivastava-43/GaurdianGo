import {
  Bot,
  MessageCircle,
  Send,
  X,
} from "lucide-react";

import { useState } from "react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm GuardianGo Assistant. How can I help you?",
    },
  ]);

  const sendMessage = () => {
    const text = input.trim();

    if (!text) return;

    setMessages((current) => [
      ...current,
      {
        sender: "user",
        text,
      },
      {
        sender: "bot",
        text: "Thanks! The GuardianGo assistant can be connected to your chatbot backend here.",
      },
    ]);

    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">

      {open && (
        <div className="mb-3 w-[min(370px,calc(100vw-2rem))] overflow-hidden rounded-4xl border border-[#17323A]/10 bg-[#FFEBD3]/95 shadow-2xl backdrop-blur-xl">

          {/* HEADER */}
          <div className="flex items-center justify-between bg-[#17323A] p-4 text-white">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-[#FFB6A6] p-2 text-[#17323A]">
                <Bot size={17} />
              </div>

              <div>

                <p className="text-sm font-bold">
                  GuardianGo Assistant
                </p>

                <p className="text-[10px] text-white/45">
                  Ask about GuardianGo
                </p>

              </div>

            </div>

            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 hover:bg-white/10"
            >
              <X size={17} />
            </button>

          </div>

          {/* MESSAGES */}
          <div className="max-h-72 space-y-2 overflow-y-auto p-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs leading-5 ${
                  message.sender === "user"
                    ? "ml-auto bg-[#67A2C5] text-white"
                    : "bg-white/70"
                }`}
              >
                {message.text}
              </div>
            ))}

          </div>

          {/* INPUT */}
          <div className="border-t border-[#17323A]/10 p-3">

            <div className="flex items-center gap-2 rounded-2xl bg-white/70 p-1.5">

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask something..."
                className="min-w-0 flex-1 bg-transparent px-2 text-xs outline-none"
              />

              <button
                onClick={sendMessage}
                className="rounded-xl bg-[#17323A] p-2.5 text-white"
              >
                <Send size={15} />
              </button>

            </div>

          </div>

        </div>
      )}

      {/* FLOATING BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="ml-auto flex items-center gap-2 rounded-full bg-[#17323A] px-4 py-3 text-sm font-bold text-white shadow-2xl transition hover:-translate-y-1"
      >
        <MessageCircle size={18} />

        <span className="hidden sm:inline">
          {open ? "Close" : "Ask GuardianGo"}
        </span>

      </button>

    </div>
  );
}

export default Chatbot;