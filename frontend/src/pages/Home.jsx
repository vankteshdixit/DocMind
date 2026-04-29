import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
      {/* HERO */}
      <div className="text-center relative">
        {/* badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm font-medium mb-8">
          ✨ AI Powered Document Intelligence
        </div>

        {/* heading */}
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-main leading-[1.05] mb-8">
          Smart Document
          <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Q&A Assistant
          </span>
        </h1>

        {/* subtitle */}
        <p className="text-xl md:text-2xl text-soft max-w-4xl mx-auto leading-relaxed">
          Upload PDFs, search intelligently, ask questions,
          and receive grounded AI answers powered by
          Retrieval Augmented Generation.
        </p>

        {/* CTA */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <Link
            to="/upload"
            className="
              px-8 py-4
              rounded-2xl
              font-semibold
              text-white
              bg-gradient-to-r
              from-blue-600
              via-indigo-600
              to-purple-600
              shadow-[0_15px_40px_rgba(37,99,235,.35)]
              hover:scale-105
              transition-all duration-300
            "
          >
            🚀 Upload Document
          </Link>

          <Link
            to="/chat"
            className="
              px-8 py-4
              rounded-2xl
              font-semibold
              text-main
              border border-white/10
              bg-white/[0.04]
              backdrop-blur-xl
              hover:bg-white/[0.08]
              hover:scale-105
              transition-all duration-300
            "
          >
            🤖 Open AI Chat
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-10 text-center">
          <div>
            <h3 className="text-4xl font-bold text-main">
              AI
            </h3>
            <p className="text-soft mt-2">
              Powered Search
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-main">
              PDF
            </h3>
            <p className="text-soft mt-2">
              Deep Understanding
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-main">
              Fast
            </h3>
            <p className="text-soft mt-2">
              Instant Answers
            </p>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-8 mt-24">
        {/* card 1 */}
        <Link
          to="/upload"
          className="
            group
            rounded-[30px]
            border border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            p-8
            shadow-[0_15px_50px_rgba(0,0,0,.15)]
            hover:-translate-y-2
            hover:shadow-[0_20px_70px_rgba(37,99,235,.18)]
            transition-all duration-500
          "
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-4xl text-white shadow-xl mb-6 group-hover:scale-105 transition">
            📤
          </div>

          <h2 className="text-2xl font-bold text-main mb-4">
            Upload PDFs
          </h2>

          <p className="text-soft leading-8 text-lg">
            Upload manuals, contracts, resumes,
            research papers, and let AI understand
            them deeply.
          </p>
        </Link>

        {/* card 2 */}
        <Link
          to="/documents"
          className="
            group
            rounded-[30px]
            border border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            p-8
            shadow-[0_15px_50px_rgba(0,0,0,.15)]
            hover:-translate-y-2
            hover:shadow-[0_20px_70px_rgba(99,102,241,.18)]
            transition-all duration-500
          "
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-4xl text-white shadow-xl mb-6 group-hover:scale-105 transition">
            📚
          </div>

          <h2 className="text-2xl font-bold text-main mb-4">
            Manage Documents
          </h2>

          <p className="text-soft leading-8 text-lg">
            Organize your uploaded knowledge base
            and manage documents effortlessly.
          </p>
        </Link>

        {/* card 3 */}
        <Link
          to="/chat"
          className="
            group
            rounded-[30px]
            border border-white/10
            bg-white/[0.04]
            backdrop-blur-2xl
            p-8
            shadow-[0_15px_50px_rgba(0,0,0,.15)]
            hover:-translate-y-2
            hover:shadow-[0_20px_70px_rgba(168,85,247,.18)]
            transition-all duration-500
          "
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-4xl text-white shadow-xl mb-6 group-hover:scale-105 transition">
            🤖
          </div>

          <h2 className="text-2xl font-bold text-main mb-4">
            Ask Anything
          </h2>

          <p className="text-soft leading-8 text-lg">
            Use a ChatGPT-style assistant for
            learning, coding help, ideas,
            and general AI conversation.
          </p>
        </Link>
      </div>

      {/* Bottom CTA */}
      <div className="mt-24">
        <div className="rounded-[36px] border border-white/10 bg-gradient-to-r from-blue-600/15 via-indigo-600/10 to-purple-600/15 backdrop-blur-2xl p-12 text-center shadow-[0_20px_70px_rgba(0,0,0,.15)]">
          <h2 className="text-4xl font-bold text-main mb-5">
            One Platform. Two AI Experiences.
          </h2>

          <p className="text-soft text-lg leading-8 max-w-3xl mx-auto mb-8">
            Use grounded AI for document intelligence,
            or switch to open AI chat for broader
            conversations and exploration.
          </p>

          <Link
            to="/upload"
            className="
              inline-flex
              px-8 py-4
              rounded-2xl
              font-semibold
              text-white
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              shadow-xl
              hover:scale-105
              transition
            "
          >
            Start Now →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;