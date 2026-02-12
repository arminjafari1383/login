import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyCode from "./pages/VerifyCode";
import NewPassword from "./pages/NewPassword";
import UploadPdf from "./pages/UploadPdf";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/reset/forgot" element={<ForgotPassword />} />
        <Route path="/reset/verify" element={<VerifyCode />} />
        <Route path="/reset/new-password" element={<NewPassword />} />
        <Route path="/upload" element={<UploadPdf />} />
      </Routes>
    </BrowserRouter>
  );
}
