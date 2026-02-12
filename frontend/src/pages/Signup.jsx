import { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");

    if (!/^09\d{9}$/.test(phone)) {
      return setErr("شماره موبایل معتبر نیست.");
    }

    try {
      await api.post("/api/accounts/register/", {
        username,
        email,
        phone,
        password,
      });
      nav("/login");
    } catch (e) {
      if (e?.response?.data?.phone)
        setErr("این شماره قبلاً ثبت شده.");
      else
        setErr("ثبت‌نام ناموفق بود.");
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h2>ثبت‌نام</h2>
      <form onSubmit={submit}>
        <input
          placeholder="نام کاربری"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />

        <input
          placeholder="ایمیل"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />

        <input
          placeholder="شماره موبایل (09...)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />

        <input
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "8px 0" }}
        />

        {err && <p style={{ color: "crimson" }}>{err}</p>}

        <button style={{ width: "100%", padding: 10 }}>
          ثبت‌نام
        </button>
      </form>

      <p style={{ marginTop: 10 }}>
        حساب دارید؟ <Link to="/login">ورود</Link>
      </p>
    </div>
  );
}
