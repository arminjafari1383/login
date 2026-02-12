import { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function ForgotPassword() {
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr(""); setMsg("");
    setLoading(true);
    try {
      await api.post("/api/accounts/password/forgot/", { phone });
      setMsg("اگر این شماره در سیستم باشد، کد ارسال شد.");
      // هدایت به صفحه وارد کردن کد
      nav("/reset/verify", { state: { phone } });
    } catch (e) {
      if (e?.response?.status === 429) setErr("زیاد درخواست دادی. چند دقیقه بعد دوباره امتحان کن.");
      else setErr("ارسال کد ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h2>فراموشی رمز</h2>
      <form onSubmit={submit}>
        <input
          placeholder="شماره موبایل (مثلاً 09...)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />
        {err && <p style={{ color: "crimson" }}>{err}</p>}
        {msg && <p style={{ color: "green" }}>{msg}</p>}
        <button disabled={loading} style={{ width: "100%", padding: 10 }}>
          {loading ? "در حال ارسال..." : "ارسال کد"}
        </button>
      </form>

      <p style={{ marginTop: 10 }}>
        <Link to="/login">بازگشت به ورود</Link>
      </p>
    </div>
  );
}
