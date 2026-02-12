import { useState } from "react";
import api, { setAuthToken } from "../api";
import { saveTokens } from "../auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/api/token/", { username, password });
      saveTokens(res.data);
      setAuthToken(res.data.access);
      nav("/profile");
    } catch {
      setErr("نام کاربری یا رمز اشتباه است");
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "60px auto" }}>
      <h2>ورود</h2>
      <form onSubmit={submit}>
        <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} style={{ width:"100%", padding:10, margin:"8px 0" }} />
        <input type="password" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} style={{ width:"100%", padding:10, margin:"8px 0" }} />
        {err && <p style={{ color:"crimson" }}>{err}</p>}
        <button style={{ width:"100%", padding:10 }}>ورود</button>
      </form>
      <p style={{ marginTop: 10 }}>
        حساب ندارید؟ <Link to="/signup">ثبت‌نام</Link>
      </p>
      <p style={{ marginTop: 10 }}>
       رمز رو فراموش کردی؟ <Link to="/reset/forgot">بازیابی</Link>
      </p>

    </div>
  );
}
