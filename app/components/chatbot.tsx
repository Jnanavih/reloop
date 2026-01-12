"use client";

import { useState } from "react";

interface Message {
  type: "user" | "assistant";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: "assistant",
      text: "Hi! I can help you decide what to do with your clothing.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  function getResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("donate")) {
      return "Donating your clothing to NGOs helps support communities in need while reducing waste. Your clothes can provide warmth and dignity to those experiencing homelessness, job seekers needing professional attire, or families facing financial hardship. It's a meaningful way to extend the life of your garments and create positive social impact.";
    }

    if (lowerMessage.includes("recycle")) {
      return "Recycling clothing helps prevent textile waste from ending up in landfills. Many materials can be transformed into new products—cotton and denim can be regenerated into new fibers, synthetics can be chemically recycled, and old fabrics can become insulation or other materials. This process significantly reduces environmental impact and supports a circular economy.";
    }

    if (lowerMessage.includes("thrift") || lowerMessage.includes("resell") || lowerMessage.includes("sell")) {
      return "Thrifting and reselling your clothing extends the garment's lifespan and gives others access to affordable, sustainable fashion. By selling your clothes, you're participating in the circular economy, reducing the demand for new clothing production, and potentially earning some money while doing good for the planet.";
    }

    return "Making sustainable choices with your clothing is important for our planet. Consider donating to help others, recycling materials that can't be reused, or selling items that still have life in them. Every garment that stays in circulation reduces waste and conserves resources. How can I help you choose the best option?";
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      type: "user",
      text: inputValue,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Get and add assistant response
    const response = getResponse(inputValue);
    const assistantMessage: Message = {
      type: "assistant",
      text: response,
    };

    setTimeout(() => {
      setMessages((prev) => [...prev, assistantMessage]);
    }, 500);

    setInputValue("");
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 px-6 py-3 font-geist text-base font-medium text-white bg-[#2F6B4F] rounded-none hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 transition-colors cursor-pointer shadow-lg z-40"
      >
        Need help?
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-white border-2 border-gray-300 rounded-none shadow-lg z-40 flex flex-col">
          {/* Header */}
          <div className="bg-[#2F6B4F] p-4 border-b-2 border-[#2F6B4F]">
            <div className="flex items-center justify-between">
              <h2 className="font-geist text-lg font-semibold text-white">
                ReLoop Assistant
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 focus:outline-none"
                aria-label="Close chat"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F7F5F2]">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 border-2 rounded-none ${
                    message.type === "user"
                      ? "bg-[#2F6B4F] text-white border-[#2F6B4F]"
                      : "bg-white text-reltext border-gray-300"
                  }`}
                >
                  <p className="font-geist text-sm whitespace-pre-wrap">
                    {message.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="border-t-2 border-gray-300 p-4 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 font-geist text-sm text-reltext bg-white border-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2F6B4F] focus:ring-1 focus:ring-[#2F6B4F]"
              />
              <button
                type="submit"
                className="px-4 py-2 font-geist text-sm font-medium text-white bg-[#2F6B4F] rounded-none hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-relgreen focus:ring-offset-2 transition-colors cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
