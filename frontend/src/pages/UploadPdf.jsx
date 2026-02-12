import { useState, useEffect } from "react";
import api, { setAuthToken } from "../api";
import { getAccess } from "../auth";
import { useNavigate } from "react-router-dom";

export default function UploadPdf() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    const access = getAccess();
    if (!access) return nav("/login");
    setAuthToken(access);
  }, [nav]);

  async function submit(e) {
    e.preventDefault();
    setErr(""); setMsg("");

    if (!file) return setErr("لطفاً یک فایل انتخاب کن.");
    if (!file.name.toLowerCase().endsWith(".pdf")) return setErr("فقط PDF مجاز است.");

    const fd = new FormData();
    fd.append("file", file);

    setLoading(true);
    try {
      await api.post("/api/accounts/documents/upload/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMsg("فایل با موفقیت آپلود شد.");
      setFile(null);
    } catch (e) {
      const detail = e?.response?.data?.file?.[0] || e?.response?.data?.detail;
      setErr(detail || "آپلود ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: "60px auto" }}>
      <h2>آپلود PDF</h2>

      <form onSubmit={submit}>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          style={{ width: "100%", margin: "10px 0" }}
        />

        {err && <p style={{ color: "crimson" }}>{err}</p>}
        {msg && <p style={{ color: "green" }}>{msg}</p>}

        <button disabled={loading} style={{ padding: 10, width: "100%" }}>
          {loading ? "در حال آپلود..." : "ارسال"}
        </button>
      </form>
    </div>
  );
}
