"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  async function sendMessage() {
    if (!message) return;

    const userMessage = {
      role: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;
    setMessage("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: currentMessage,
      }),
    });

    const data = await res.json();

    const botMessage = {
      role: "bot",
      text: data.message,
    };

    setMessages((prev) => [...prev, botMessage]);
  }

  return (
    <main className="min-h-screen p-10 bg-gray-100">
      <div className="max-w-2xl mx-auto bg-white p-5 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-5">
          AI Chat Bot
        </h1>

        <div className="space-y-3 mb-5">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={
                msg.role === "user"
                  ? "text-right"
                  : "text-left"
              }
            >
              <div
                className={
                  msg.role === "user"
                    ? "inline-block bg-blue-500 text-white p-3 rounded-xl"
                    : "inline-block bg-gray-200 p-3 rounded-xl text-black"
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="border p-3 flex-1 rounded text-black"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Напиши сообщение..."
          />

          <button
            onClick={sendMessage}
            className="bg-black text-white px-5 rounded"
          >
            Send
          </button>
        </div>

      </div>
    </main>
  );
}