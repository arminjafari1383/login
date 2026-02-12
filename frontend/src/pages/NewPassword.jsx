import { useState } from "react";
import api from "../api";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function NewPassword() {
  const loc = useLocation();
  const nav = useNavigate();

  const [phone, setPhone] = useState(loc.state?.phone || "");
  const [resetToken, setResetToken] = useState(loc.state?.reset_token || "");
  const [newPassword, setNewPassword] = useState("");
  const [newPassword2, setNewPassword2] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(""); setMsg("");

    if (newPassword.length < 6) return setErr("رمز باید حداقل ۶ کاراکتر باشد.");
    if (newPassword !== newPassword2) return setErr("رمزها با هم یکی نیستند.");

    setLoading(true);
    try {
      await api.post("/api/accounts/password/reset/", {
        phone,
        reset_token: resetToken,
        new_password: newPassword,
      });
      setMsg("رمز با موفقیت تغییر کرد. در حال انتقال به ورود...");
      setTimeout(() => nav("/login"), 800);
    } catch {
      setErr("توکن نامعتبر/منقضی شده یا درخواست اشتباه است.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h2>تعیین رمز جدید</h2>
      <form onSubmit={submit}>
        <input
          placeholder="شماره موبایل"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />
        <input
          placeholder="reset_token"
          value={resetToken}
          onChange={(e) => setResetToken(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />
        <input
          type="password"
          placeholder="رمز جدید"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />
        <input
          type="password"
          placeholder="تکرار رمز جدید"
          value={newPassword2}
          onChange={(e) => setNewPassword2(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />

        {err && <p style={{ color: "crimson" }}>{err}</p>}
        {msg && <p style={{ color: "green" }}>{msg}</p>}

        <button disabled={loading} style={{ width: "100%", padding: 10 }}>
          {loading ? "در حال ثبت..." : "تغییر رمز"}
        </button>
      </form>

      <p style={{ marginTop: 10 }}>
        <Link to="/login">بازگشت به ورود</Link>
      </p>
    </div>
  );
}
