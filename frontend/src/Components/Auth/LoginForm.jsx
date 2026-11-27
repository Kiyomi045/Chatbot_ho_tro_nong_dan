import { Link, useNavigate } from "react-router";
import { useState } from "react";
import api from "~/services/api";

import { useAuth } from "~/contexts/AuthContext";
function LoginForm({ setIsLogin }) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: email,
        password: password,
      });

      const data = response.data;

      login(data.user, data.access_token);

      navigate("/chat");
    } catch (err) {
      setError(err.response?.data?.detail || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className=" flex gap-2 flex-col">
      <label className="text-[18px] font-medium" htmlFor="email">
        Email
      </label>
      <input
        className="mb-2 p-2 border rounded-xl border-gray-500 transition-colors focus:border-green-500 focus:outline-none focus:shadow-[0_0_0_2px_rgba(34,197,94,0.15)]"
        type="email"
        id="email"
        placeholder="tenban@gmail.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
        required
      />

      <label className="text-[18px] font-medium" htmlFor="password">
        Mật khẩu
      </label>
      <input
        className="mb-2 p-2 border rounded-xl border-gray-500 transition-colors focus:border-green-500 focus:outline-none focus:shadow-[0_0_0_2px_rgba(34,197,94,0.15)]"
        type="password"
        id="password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
        placeholder="Ít nhất 8 kí tự"
        required
      />
      {/* Báo lỗi */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="rounded-xl p-2 text-white font-semibold bg-primary/80 hover:bg-primary"
      >
        {loading ? "Đang đăng nhập" : "Đăng nhập"}
      </button>
      <div className="text-center">
        Chưa có tài khoản?
        <a
          className="pl-2 text-primary underline"
          onClick={() => {
            setIsLogin(false);
          }}
        >
          Đăng ký ngay
        </a>
      </div>
    </form>
  );
}

export default LoginForm;
