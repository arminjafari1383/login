import { useState } from "react";
import api from "../api";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function VerifyCode() {
  const loc = useLocation();
  const nav = useNavigate();

  const [phone, setPhone] = useState(loc.state?.phone || "");
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const res = await api.post("/api/accounts/password/verify/", { phone, code });
      const reset_token = res.data.reset_token;
      nav("/reset/new-password", { state: { phone, reset_token } });
    } catch {
      setErr("کد نامعتبر یا منقضی شده است.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h2>تأیید کد پیامکی</h2>
      <form onSubmit={submit}>
        <input
          placeholder="شماره موبایل"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />
        <input
          placeholder="کد پیامکی"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />
        {err && <p style={{ color: "crimson" }}>{err}</p>}
        <button disabled={loading} style={{ width: "100%", padding: 10 }}>
          {loading ? "در حال بررسی..." : "تأیید کد"}
        </button>
      </form>

      <p style={{ marginTop: 10 }}>
        کد نیومد؟ <Link to="/reset/forgot">ارسال دوباره</Link>
      </p>
    </div>
  );
}
