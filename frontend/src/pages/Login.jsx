import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post(
        "/login",
        {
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
      alert("Login failed");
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
            ✨ Welcome Back to DocMind
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-main leading-tight tracking-tight mb-6">
            Your AI Powered
            <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Document Workspace
            </span>
          </h1>

          <p className="text-soft text-lg leading-9 mb-8 max-w-xl">
            Continue where you left off. Upload PDFs,
            search intelligently, chat with documents,
            and get instant grounded AI answers —
            all in one modern workspace.
          </p>

          <div className="space-y-5">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shrink-0">
                📄
              </div>

              <div>
                <h3 className="text-main font-semibold text-lg mb-1">
                  Understand Documents Faster
                </h3>

                <p className="text-soft">
                  Extract insights from manuals,
                  reports, contracts, resumes,
                  and research papers instantly.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shrink-0">
                🤖
              </div>

              <div>
                <h3 className="text-main font-semibold text-lg mb-1">
                  Chat With Your PDFs
                </h3>

                <p className="text-soft">
                  Ask natural questions and receive
                  AI-generated answers grounded in
                  your uploaded documents.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-lg shrink-0">
                ⚡
              </div>

              <div>
                <h3 className="text-main font-semibold text-lg mb-1">
                  Fast, Smart & Interactive
                </h3>

                <p className="text-soft">
                  Experience ChatGPT-style interaction
                  combined with document intelligence.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto rounded-[28px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-[0_20px_50px_rgba(37,99,235,.35)] mb-6">
              AI
            </div>

            <h2 className="text-4xl font-bold text-main mb-3">
              Login
            </h2>

            <p className="text-soft text-lg">
              Access your intelligent workspace
            </p>
          </div>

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
            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >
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
                  ? "Logging in..."
                  : "Login →"}
              </button>
            </form>

            <p className="text-soft mt-6 text-center">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-400 font-semibold hover:text-blue-300"
              >
                Create account
              </Link>
            </p>
          </div>

          <p className="text-center text-soft text-sm mt-6">
            Secure access to your AI-powered workspace
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;