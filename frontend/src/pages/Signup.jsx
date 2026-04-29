import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post(
        "/signup",
        {
          name,
          email,
          password,
        }
      );

      if (res.data.error) {
        alert(res.data.error);
        return;
      }

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[90vh] flex items-center px-6 py-12">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm font-medium mb-6">
            ✨ Welcome to DocMind
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-main leading-tight tracking-tight mb-6">
            Turn PDFs into
            <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Intelligent Conversations
            </span>
          </h1>

          <p className="text-soft text-lg leading-9 mb-8 max-w-xl">
            DocMind helps you upload documents,
            ask natural questions, chat with PDFs,
            and get instant AI-powered answers —
            all in one intelligent workspace.
          </p>

          <div className="space-y-5">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shrink-0">
                📄
              </div>

              <div>
                <h3 className="text-main font-semibold text-lg mb-1">
                  Smart PDF Understanding
                </h3>

                <p className="text-soft">
                  Upload research papers, resumes,
                  manuals, contracts, and more.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shrink-0">
                🤖
              </div>

              <div>
                <h3 className="text-main font-semibold text-lg mb-1">
                  AI Powered Answers
                </h3>

                <p className="text-soft">
                  Ask questions naturally and receive
                  context-aware grounded responses.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg shrink-0">
                ⚡
              </div>

              <div>
                <h3 className="text-main font-semibold text-lg mb-1">
                  Fast & Interactive
                </h3>

                <p className="text-soft">
                  Chat with your documents in real-time
                  like ChatGPT, but grounded in your files.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div
          className="
            rounded-[34px]
            border border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            shadow-[0_20px_60px_rgba(0,0,0,.18)]
            p-8 md:p-10
          "
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto rounded-[28px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-[0_20px_50px_rgba(37,99,235,.35)] mb-5">
              AI
            </div>

            <h2 className="text-4xl font-bold text-main mb-2">
              Create Account
            </h2>

            <p className="text-soft">
              Start your intelligent document journey
            </p>
          </div>

          <form
            onSubmit={handleSignup}
            className="space-y-5"
          >
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="
                w-full h-14 rounded-2xl
                border border-white/10
                bg-white/[0.04]
                px-5 text-main
                placeholder:text-soft
                outline-none
                focus:border-blue-500/40
                focus:ring-4
                focus:ring-blue-500/10
              "
              required
            />

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="
                w-full h-14 rounded-2xl
                border border-white/10
                bg-white/[0.04]
                px-5 text-main
                placeholder:text-soft
                outline-none
                focus:border-blue-500/40
                focus:ring-4
                focus:ring-blue-500/10
              "
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="
                w-full h-14 rounded-2xl
                border border-white/10
                bg-white/[0.04]
                px-5 text-main
                placeholder:text-soft
                outline-none
                focus:border-blue-500/40
                focus:ring-4
                focus:ring-blue-500/10
              "
              required
            />

            <button
              disabled={loading}
              className="
                w-full h-14 rounded-2xl
                font-semibold text-white
                bg-gradient-to-r
                from-blue-600
                via-indigo-600
                to-purple-600
                shadow-[0_15px_40px_rgba(37,99,235,.35)]
                hover:scale-[1.02]
                transition-all duration-300
                disabled:opacity-60
              "
            >
              {loading
                ? "Creating account..."
                : "Create Account →"}
            </button>
          </form>

          <p className="text-soft mt-6 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-400 font-semibold hover:text-blue-300"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Signup;