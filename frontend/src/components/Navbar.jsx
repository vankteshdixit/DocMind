import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

function Navbar({ darkMode, setDarkMode }) {
  const location = useLocation();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [user, setUser] =
    useState(null);

  const profileRef = useRef(null);

  /* sync auth */
  useEffect(() => {
    const syncUser = () => {
      const stored =
        localStorage.getItem("user");

      setUser(
        stored
          ? JSON.parse(stored)
          : null
      );
    };

    syncUser();

    window.addEventListener(
      "storage",
      syncUser
    );

    window.addEventListener(
      "focus",
      syncUser
    );

    return () => {
      window.removeEventListener(
        "storage",
        syncUser
      );
      window.removeEventListener(
        "focus",
        syncUser
      );
    };
  }, [location.pathname]);

  /* close dropdown */
  useEffect(() => {
    const handler = (e) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(
          e.target
        )
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handler
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handler
      );
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  const navLink = (path) => {
    const active =
      location.pathname === path;

    return `
      px-5 py-3 rounded-xl
      text-sm font-medium
      transition-all duration-300
      ${
        active
          ? "bg-white/10 text-white"
          : "text-soft hover:text-white hover:bg-white/5"
      }
    `;
  };

  const firstLetter =
    user?.name?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-2xl">
      <nav className="max-w-7xl mx-auto h-24 px-6 lg:px-10 flex items-center justify-between gap-6">
        {/* LEFT */}
        <Link
          to="/"
          className="flex items-center gap-4 shrink-0"
        >
          <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-xl">
            AI
          </div>

          <div>
            <h1 className="text-2xl font-bold text-main tracking-tight">
              DocMind
            </h1>

            <p className="text-sm text-soft">
              AI document workspace
            </p>
          </div>
        </Link>

        {/* CENTER */}
        <div className="hidden lg:flex items-center gap-1 rounded-3xl border border-white/10 bg-white/[0.03] px-2 py-2">
          <Link
            to="/"
            className={navLink("/")}
          >
            Home
          </Link>

          <Link
            to="/upload"
            className={navLink("/upload")}
          >
            Upload
          </Link>

          <Link
            to="/documents"
            className={navLink(
              "/documents"
            )}
          >
            Documents
          </Link>

          <Link
            to="/chat"
            className={navLink("/chat")}
          >
            AI Chat
          </Link>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="w-12 h-12 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition flex items-center justify-center text-lg"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {!user ? (
            <>
              <Link
                to="/login"
                className="px-5 py-3 rounded-xl font-medium text-main hover:bg-white/5 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="px-6 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg hover:scale-105 transition"
              >
                Get Started
              </Link>
            </>
          ) : (
            <div
              ref={profileRef}
              className="relative"
            >
              <button
                onClick={() =>
                  setProfileOpen(
                    !profileOpen
                  )
                }
                className="flex items-center gap-3 px-3 py-2 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-semibold">
                  {firstLetter}
                </div>

                <div className="text-left">
                  <p className="text-main text-sm font-semibold">
                    {user.name}
                  </p>

                  <p className="text-soft text-xs">
                    Account
                  </p>
                </div>

                <span className="text-soft">
                  ▼
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-60 rounded-3xl border border-white/10 bg-black/50 backdrop-blur-2xl p-2 shadow-2xl">
                  <Link
                    to="/documents"
                    className="block px-4 py-3 rounded-2xl text-main hover:bg-white/5"
                  >
                    📚 Documents
                  </Link>

                  <Link
                    to="/upload"
                    className="block px-4 py-3 rounded-2xl text-main hover:bg-white/5"
                  >
                    📤 Upload
                  </Link>

                  <Link
                    to="/chat"
                    className="block px-4 py-3 rounded-2xl text-main hover:bg-white/5"
                  >
                    🤖 AI Chat
                  </Link>

                  <div className="my-2 border-t border-white/10"></div>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-3 rounded-2xl text-red-400 hover:bg-red-500/10"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* MOBILE */}
        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="lg:hidden w-11 h-11 rounded-xl border border-white/10 bg-white/[0.03]"
        >
          ☰
        </button>
      </nav>
    </header>
  );
}

export default Navbar;