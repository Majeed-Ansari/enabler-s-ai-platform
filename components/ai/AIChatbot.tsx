"use client";

import { useState } from "react";

const AIChatbot = () => {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    {
      role: string;
      content: string;
    }[]
  >([]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!message.trim()) return;

    // Add user message
    const updatedMessages = [
      ...messages,
      {
        role: "user",
        content: message,
      },
    ];

    setMessages(updatedMessages);

    setLoading(true);

    try {

      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await response.json();

      console.log("API RESPONSE:", data);

      // Add AI response
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            data.reply || "No AI response generated.",
        },
      ]);

    } catch (error) {

      console.error(error);

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Something went wrong.",
        },
      ]);

    } finally {

      setLoading(false);
      setMessage("");
    }
  };

  return (
    <section className="py-24 px-6">

      <div className="max-w-4xl mx-auto">

        <h2 className="text-4xl font-bold mb-10 text-center">
          Enabler-S AI Assistant
        </h2>

        {/* Chat Messages */}
        <div className="space-y-6 mb-8">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`p-5 rounded-3xl ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white ml-auto max-w-3xl"
                  : "bg-white/5 border border-white/10 text-gray-200 mr-auto max-w-3xl"
              }`}
            >
              {msg.content}
            </div>
          ))}

          {loading && (
            <div className="bg-white/5 border border-white/10 p-5 rounded-3xl max-w-xs">
              Thinking...
            </div>
          )}

        </div>

        {/* Input */}
        <div className="flex gap-4">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about business setup, AI compliance, UAE licensing..."
            className="flex-1 bg-black border border-white/10 rounded-2xl px-6 py-4 outline-none"
          />

          <button
            onClick={sendMessage}
            className="bg-gradient-to-r from-purple-600 to-orange-500 px-8 py-4 rounded-2xl font-semibold"
          >
            Send
          </button>

        </div>

      </div>
    </section>
  );
};

export default AIChatbot;