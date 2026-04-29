import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

function Documents() {
  const [documents, setDocuments] =
    useState([]);
  const [loading, setLoading] =
    useState(true);

  const fetchDocuments = async () => {
    try {
      const res = await api.get(
        "/documents"
      );

      setDocuments(
        res.data.documents || []
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm(
      "Delete this document?"
    );

    if (!ok) return;

    try {
      await api.delete(
        `/documents/${id}`
      );

      setDocuments((prev) =>
        prev.filter(
          (doc) => doc.id !== id
        )
      );
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-center items-center h-[50vh]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl px-10 py-8 shadow-xl text-center">
            <div className="w-14 h-14 mx-auto border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-5"></div>

            <p className="text-main text-lg font-medium">
              Loading documents...
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm font-medium mb-5">
          📚 DOCUMENT LIBRARY
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-main tracking-tight mb-4">
          Your Documents
        </h1>

        <p className="text-soft text-lg max-w-2xl mb-6">
          Manage, organize, and chat with your uploaded PDFs.
        </p>

        {/* ONLY COUNT */}
        <div className="inline-flex items-center gap-4 px-5 py-4 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-lg">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg">
            📄
          </div>

          <div>
            <p className="text-sm text-soft">
              Total Documents
            </p>

            <p className="text-main text-2xl font-bold">
              {documents.length}
            </p>
          </div>
        </div>
      </div>

      {/* Empty */}
      {documents.length === 0 ? (
        <div className="rounded-[34px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-16 text-center shadow-[0_20px_60px_rgba(0,0,0,.18)]">
          <div className="w-24 h-24 mx-auto rounded-[28px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-5xl text-white shadow-xl mb-6">
            📄
          </div>

          <h2 className="text-3xl font-bold text-main mb-3">
            No documents yet
          </h2>

          <p className="text-soft text-lg">
            Upload your first PDF and start chatting with AI.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="
                group
                rounded-[30px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-7
                shadow-[0_15px_50px_rgba(0,0,0,.15)]
                hover:-translate-y-2
                hover:shadow-[0_20px_70px_rgba(37,99,235,.18)]
                transition-all duration-500
                flex flex-col justify-between
                min-h-[260px]
              "
            >
              {/* TOP */}
              <div>
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-3xl text-white shadow-xl">
                    📄
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-main break-words leading-tight mb-6">
                  {doc.document}
                </h2>

                {/* ONLY DATE - NO DOC ID */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-4">
                  <p className="text-xs text-soft mb-1">
                    Uploaded On
                  </p>

                  <p className="text-main font-medium">
                    {new Date(
                      doc.created_at
                    ).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-4 mt-7">
                <Link
                  to={`/ask/${doc.id}`}
                  className="
                    h-14
                    rounded-2xl
                    flex items-center justify-center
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
                  🤖 Ask AI
                </Link>

                <button
                  onClick={() =>
                    handleDelete(doc.id)
                  }
                  className="
                    h-14
                    rounded-2xl
                    font-semibold
                    text-white
                    bg-gradient-to-r
                    from-red-500
                    to-red-600
                    shadow-lg
                    hover:scale-[1.03]
                    transition
                  "
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Documents;