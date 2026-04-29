import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [uploading, setUploading] =
    useState(false);
  const [message, setMessage] =
    useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage(
        "Please choose a PDF file."
      );
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    setMessage("");

    try {
      const res = await api.post(
        "/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      const docId = res.data.id;

      setMessage(
        "Upload successful."
      );

      setTimeout(() => {
        navigate(`/ask/${docId}`);
      }, 800);
    } catch (err) {
      console.error(err);
      setMessage("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-10 py-14">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm font-medium mb-5">
          📄 DOCUMENT UPLOAD
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-main tracking-tight mb-4">
          Upload Your PDF
        </h1>

        <p className="text-soft text-lg max-w-2xl mx-auto leading-relaxed">
          Upload documents and start an intelligent conversation with AI.
        </p>
      </div>

      {/* Card */}
      <div
        className="
          rounded-[36px]
          border border-white/10
          bg-white/[0.04]
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,.18)]
          p-8 md:p-10
        "
      >
        {/* Upload zone */}
        <label
          className="
            block
            cursor-pointer
            rounded-[32px]
            border-2 border-dashed border-blue-400/30
            bg-gradient-to-b from-blue-500/[0.05] to-transparent
            hover:border-blue-400/60
            hover:bg-blue-500/[0.06]
            transition-all duration-300
            p-14
            text-center
          "
        >
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) =>
              setFile(
                e.target.files[0]
              )
            }
          />

          <div className="w-28 h-28 mx-auto rounded-[30px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-5xl text-white shadow-[0_15px_40px_rgba(37,99,235,.35)] mb-7">
            📄
          </div>

          <h2 className="text-3xl font-bold text-main mb-3">
            Choose PDF File
          </h2>

          <p className="text-soft text-lg">
            Click here to browse and upload your document
          </p>
        </label>

        {/* Selected file */}
        {file && (
          <div className="mt-6 rounded-[26px] border border-white/10 bg-white/[0.04] p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white text-xl shadow-lg shrink-0">
              ✓
            </div>

            <div className="min-w-0">
              <p className="text-sm text-soft mb-1">
                Selected file
              </p>

              <h3 className="text-main font-semibold text-lg truncate">
                {file.name}
              </h3>
            </div>
          </div>
        )}

        {/* Button */}
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="
            mt-7
            w-full
            h-14
            rounded-2xl
            font-semibold
            text-lg
            text-white
            bg-gradient-to-r
            from-blue-600
            via-indigo-600
            to-purple-600
            shadow-[0_15px_40px_rgba(37,99,235,.35)]
            hover:scale-[1.01]
            transition-all duration-300
            disabled:opacity-60
            disabled:hover:scale-100
          "
        >
          {uploading
            ? "Uploading..."
            : "🚀 Upload PDF"}
        </button>

        {/* Message */}
        {message && (
          <div
            className={`
              mt-6
              rounded-2xl
              px-5 py-4
              font-medium
              border
              ${
                message.includes(
                  "successful"
                )
                  ? `
                    text-green-300
                    border-green-500/20
                    bg-green-500/10
                  `
                  : `
                    text-red-300
                    border-red-500/20
                    bg-red-500/10
                  `
              }
            `}
          >
            {message}
          </div>
        )}
      </div>
    </section>
  );
}

export default Upload;