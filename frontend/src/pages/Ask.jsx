import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";

function Ask() {
  const { documentId } = useParams();

  const [question, setQuestion] =
    useState("");

  const [sessionId, setSessionId] =
    useState(null);

  const [sessions, setSessions] =
    useState([]);

  const [messages, setMessages] =
    useState([
      {
        role: "assistant",
        content:
          "Hi 👋 I'm ready. Ask me anything about this document.",
      },
    ]);

  const [loading, setLoading] =
    useState(false);

  const loadSessions = async () => {
    const res = await api.get(
      `/document-chat-history/${documentId}`
    );

    setSessions(
      res.data.sessions || []
    );
  };

  const loadMessages = async (id) => {
    const res = await api.get(
      `/document-chat-messages/${id}`
    );

    setSessionId(id);

    setMessages(
      res.data.messages.length
        ? res.data.messages
        : [
            {
              role: "assistant",
              content:
                "Hi 👋 I'm ready.",
            },
          ]
    );
  };

  useEffect(() => {
    loadSessions();
  }, [documentId]);

  const newChat = () => {
    setSessionId(null);

    setMessages([
      {
        role: "assistant",
        content:
          "Hi 👋 I'm ready. Ask me anything about this document.",
      },
    ]);
  };

  const askQuestion = async () => {
    if (!question.trim() || loading)
      return;

    const updated = [
      ...messages,
      {
        role: "user",
        content: question,
      },
    ];

    setMessages(updated);
    setLoading(true);

    const currentQuestion = question;
    setQuestion("");

    try {
      const res = await api.post(
        "/chat-with-doc",
        {
          document_id:
            String(documentId),
          message: currentQuestion,
          history: updated,
          session_id: sessionId,
        }
      );

      if (!sessionId) {
        setSessionId(
          res.data.session_id
        );
        loadSessions();
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.reply,
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid lg:grid-cols-12 gap-8">
      {/* Sidebar */}
      <aside
        className="
          lg:col-span-3
          rounded-[32px]
          border border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,.18)]
          p-5
          h-[78vh]
          flex
          flex-col
        "
      >
        <div className="mb-5">
          <p className="text-sm text-soft mb-2">
            Active Document
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-main font-medium break-all">
            📄 {documentId}
          </div>
        </div>

        <button
          onClick={newChat}
          className="
            w-full
            h-14
            rounded-2xl
            font-semibold
            text-white
            bg-gradient-to-r
            from-blue-600
            via-indigo-600
            to-purple-600
            shadow-lg
            hover:scale-[1.02]
            transition
            mb-6
          "
        >
          + New Chat
        </button>

        <div className="mb-4">
          <h3 className="text-main font-semibold text-lg">
            Chat History
          </h3>

          <p className="text-soft text-sm mt-1">
            Previous conversations
          </p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {sessions.length === 0 ? (
            <div className="text-soft text-sm rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              No chats yet
            </div>
          ) : (
            sessions.map((s) => (
              <button
                key={s.id}
                onClick={() =>
                  loadMessages(s.id)
                }
                className={`
                  w-full
                  text-left
                  p-4
                  rounded-2xl
                  border
                  transition
                  ${
                    sessionId === s.id
                      ? "border-blue-500/30 bg-blue-500/10 text-main"
                      : "border-white/10 bg-white/[0.03] text-soft hover:bg-white/[0.06] hover:text-main"
                  }
                `}
              >
                <div className="font-medium truncate">
                  💬 {s.title}
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Chat */}
      <div
        className="
          lg:col-span-9
          rounded-[34px]
          border border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,.18)]
          overflow-hidden
          flex
          flex-col
          h-[78vh]
        "
      >
        {/* Header */}
        <div className="px-7 py-5 border-b border-white/10 bg-black/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-xl shadow-lg">
              AI
            </div>

            <div>
              <h2 className="text-2xl font-bold text-main">
                Document Chat
              </h2>

              <p className="text-soft mt-1">
                Context-aware AI answers grounded in your PDF
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-7 py-7 space-y-6">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-4 ${
                m.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              {m.role !== "user" && (
                <div className="w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                  📄
                </div>
              )}

              <div
                className={`
                  max-w-[78%]
                  px-6
                  py-5
                  rounded-[28px]
                  leading-8
                  shadow-lg
                  whitespace-pre-wrap
                  ${
                    m.role === "user"
                      ? "text-white bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600 rounded-br-md"
                      : "text-main border border-white/10 bg-white/[0.04] rounded-bl-md"
                  }
                `}
              >
                {m.content}
              </div>

              {m.role === "user" && (
                <div className="w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg">
                  U
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-4 items-start">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                📄
              </div>

              <div className="px-6 py-5 rounded-[28px] border border-white/10 bg-white/[0.04]">
                <div className="flex gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce [animation-delay:.15s]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-bounce [animation-delay:.3s]"></span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-white/10 bg-black/10 flex gap-4">
          <input
            value={question}
            onChange={(e) =>
              setQuestion(
                e.target.value
              )
            }
            onKeyDown={(e) =>
              e.key === "Enter" &&
              askQuestion()
            }
            className="
              flex-1
              h-14
              rounded-2xl
              border border-white/10
              bg-white/[0.04]
              px-5
              text-main
              placeholder:text-soft
              outline-none
              focus:border-blue-500/40
              focus:ring-4
              focus:ring-blue-500/10
            "
            placeholder="Ask anything about this document..."
          />

          <button
            onClick={askQuestion}
            className="
              px-8
              h-14
              rounded-2xl
              font-semibold
              text-white
              bg-gradient-to-r
              from-blue-600
              via-indigo-600
              to-purple-600
              shadow-lg
              hover:scale-[1.03]
              transition
            "
          >
            🚀 Send
          </button>
        </div>
      </div>
    </section>
  );
}

export default Ask;