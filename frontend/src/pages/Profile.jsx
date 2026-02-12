import { useEffect, useState } from "react";
import api, { setAuthToken } from "../api";
import { getAccess, logout } from "../auth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [me, setMe] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const access = getAccess();
    if (!access) {
      nav("/login");
      return;
    }
    setAuthToken(access);
    api.get("/api/accounts/me/")
      .then(res => setMe(res.data))
      .catch(() => nav("/login"));
  }, [nav]);

  function doLogout() {
    logout();
    setAuthToken(null);
    nav("/login");
  }

  return (
    <div style={{ maxWidth: 520, margin: "60px auto" }}>
      <h2>پروفایل</h2>
      {!me ? <p>در حال دریافت...</p> : (
        <pre style={{ background:"#2b9731", padding:12 }}>
{JSON.stringify(me, null, 2)}
        </pre>
      )}
      <button onClick={() => nav("/upload")} style={{ padding:10, marginRight: 8 }}>
       آپلود PDF
      </button>
      <button onClick={doLogout} style={{ padding:10 }}>خروج</button>

    </div>
  );
}
