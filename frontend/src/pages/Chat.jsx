import { useEffect, useRef, useState } from "react";
import api from "../api/client";

function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi 👋 I'm your AI assistant. Ask me anything — documents, summaries, explanations, ideas, or general questions.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/chat", {
        message: currentInput,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry — something went wrong while processing your request.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 lg:px-10 py-10 h-[calc(100vh-96px)] flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm font-medium mb-4">
          ✨ AI ASSISTANT
        </span>

        <h1 className="text-5xl md:text-6xl font-bold text-main tracking-tight mb-3">
          AI Chat
        </h1>

        <p className="text-soft text-lg">
          Chat naturally with your intelligent assistant.
        </p>
      </div>

      {/* Chat area */}
      <div
        className="
          flex-1
          rounded-[32px]
          border border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,.18)]
          overflow-hidden
          flex
          flex-col
        "
      >
        {/* messages */}
        <div className="flex-1 overflow-y-auto px-6 lg:px-8 py-8 space-y-6">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-4 ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              {/* assistant avatar */}
              {msg.role === "assistant" && (
                <div className="w-12 h-12 rounded-2xl shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                  AI
                </div>
              )}

              {/* bubble */}
              <div
                className={`
                  max-w-[78%]
                  px-6
                  py-5
                  rounded-[28px]
                  leading-8
                  text-[16px]
                  shadow-lg
                  whitespace-pre-wrap
                  ${
                    msg.role === "user"
                      ? `
                        text-white
                        bg-gradient-to-r
                        from-blue-600
                        via-indigo-600
                        to-purple-600
                        rounded-br-md
                      `
                      : `
                        text-main
                        border border-white/10
                        bg-white/[0.04]
                        rounded-bl-md
                      `
                  }
                `}
              >
                {msg.content}
              </div>

              {/* user avatar */}
              {msg.role === "user" && (
                <div className="w-12 h-12 rounded-2xl shrink-0 bg-gradient-to-r from-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
                  U
                </div>
              )}
            </div>
          ))}

          {/* loading */}
          {loading && (
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                AI
              </div>

              <div className="px-6 py-5 rounded-[28px] rounded-bl-md border border-white/10 bg-white/[0.04] text-main shadow-lg">
                <div className="flex gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce [animation-delay:.15s]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce [animation-delay:.3s]"></span>
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* input area */}
        <div className="border-t border-white/10 p-5 lg:p-6 bg-black/10 backdrop-blur-xl">
          <div className="flex gap-4 items-end">
            <input
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={(e) =>
                e.key === "Enter" &&
                !e.shiftKey &&
                handleSend()
              }
              placeholder="Ask anything..."
              className="
                flex-1
                h-14
                rounded-2xl
                border border-white/10
                bg-white/[0.04]
                px-6
                text-main
                placeholder:text-soft
                outline-none
                focus:border-blue-500/40
                focus:ring-4
                focus:ring-blue-500/10
                transition
              "
            />

            <button
              onClick={handleSend}
              disabled={loading}
              className="
                h-14
                px-8
                rounded-2xl
                font-semibold
                text-white
                bg-gradient-to-r
                from-blue-600
                via-indigo-600
                to-purple-600
                shadow-[0_10px_30px_rgba(37,99,235,.35)]
                hover:scale-105
                transition-all
                duration-300
                disabled:opacity-60
                disabled:hover:scale-100
              "
            >
              🚀 Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Chat;