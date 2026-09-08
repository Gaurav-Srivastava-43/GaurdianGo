import {
  Bot,
  MessageCircle,
  Send,
  X,
} from "lucide-react";

import { useState } from "react";

const getBotResponse = (message) => {
  const text = message.toLowerCase();

  if (
    text.includes("heart rate") ||
    text.includes("hr") ||
    text.includes("bpm")
  ) {
    return "GuardianGo monitors heart rate through the MAX30102 sensor. The dashboard displays the current reading and its history.";
  }

  if (
    text.includes("spo2") ||
    text.includes("oxygen") ||
    text.includes("blood oxygen")
  ) {
    return "GuardianGo uses the MAX30102 sensor to monitor SpO2 (blood oxygen saturation) and display the readings on the dashboard.";
  }

  if (
    text.includes("sos") ||
    text.includes("emergency") ||
    text.includes("help")
  ) {
    return "GuardianGo can initiate an SOS workflow when a serious safety condition or a recognized help word is detected. The wearable provides a 30-second vibrating feedback period before the alert workflow continues.";
  }

  if (
    text.includes("location") ||
    text.includes("gps")
  ) {
    return "GuardianGo can use smartphone GPS information to provide the user's location during an emergency situation.";
  }

  if (
    text.includes("blynk")
  ) {
    return "Blynk is used to receive and display wearable data such as heart rate, SpO2, wrist status, SOS status, countdown and device information.";
  }

  if (
    text.includes("sensor") ||
    text.includes("device")
  ) {
    return "The GuardianGo wearable uses sensors including the MAX30102 for heart rate and SpO2 monitoring, an accelerometer for wrist-worn detection, and additional hardware for emergency feedback.";
  }

  if (
    text.includes("dashboard") ||
    text.includes("website")
  ) {
    return "The GuardianGo web dashboard provides health readings, safety information, device status, location information and supporting health resources.";
  }

  if (
    text.includes("diet") ||
    text.includes("nutrition") ||
    text.includes("food")
  ) {
    return "DietPal is currently a prototype nutrition-planning section. More advanced data-driven functionality can be connected later.";
  }

  if (
    text.includes("know more") ||
    text.includes("resources") ||
    text.includes("guide")
  ) {
    return "The Know More section contains general resources covering exercise, health awareness, first aid and emergency information, and weather awareness.";
  }

  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("hey")
  ) {
    return "Hi! I can help you understand GuardianGo's health monitoring, SOS workflow, sensors, dashboard and other project features.";
  }

  return "I can currently help with GuardianGo's health monitoring, SOS system, sensors, Blynk dashboard, GPS/location support and website features.";
};

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm GuardianGo Assistant. Ask me about the device, health monitoring, SOS, Blynk or the dashboard.",
    },
  ]);

  const sendMessage = () => {
    const text = input.trim();

    if (!text) return;

    const botResponse = getBotResponse(text);

    setMessages((current) => [
      ...current,
      {
        sender: "user",
        text,
      },
      {
        sender: "bot",
        text: botResponse,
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
                  GuardianGo information assistant
                </p>
              </div>

            </div>

            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 hover:bg-white/10"
              aria-label="Close chatbot"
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
                placeholder="Ask about GuardianGo..."
                className="min-w-0 flex-1 bg-transparent px-2 text-xs outline-none"
                aria-label="Ask GuardianGo Assistant"
              />

              <button
                onClick={sendMessage}
                className="rounded-xl bg-[#17323A] p-2.5 text-white transition hover:opacity-90"
                aria-label="Send message"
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
        aria-label={open ? "Close GuardianGo Assistant" : "Open GuardianGo Assistant"}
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