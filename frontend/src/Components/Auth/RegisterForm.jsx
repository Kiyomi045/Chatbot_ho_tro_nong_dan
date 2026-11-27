import { useState } from "react";
import api from "~/services/api";

function RegisterForm({ setIsLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/register", {
        full_name: name,
        email: email,
        password: password,
      });
      setIsLogin(true);
    } catch (err) {
      const detail = err.response?.data?.detail;
      console.log(detail);

      setError(Array.isArray(detail) ? detail[0] : "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className=" flex gap-2 flex-col">
      <label className="text-[18px] font-medium" htmlFor="name">
        Tên của bạn
      </label>
      <input
        className="mb-2 p-2 border rounded-xl border-gray-500 transition-colors focus:border-green-500 focus:outline-none focus:shadow-[0_0_0_2px_rgba(34,197,94,0.15)]"
        type="text"
        id="name"
        placeholder="Ví dụ: Phạm Thế Hùng"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label className="text-[18px] font-medium" htmlFor="email">
        Email
      </label>
      <input
        className="mb-2 p-2 border rounded-xl border-gray-500 transition-colors focus:border-green-500 focus:outline-none focus:shadow-[0_0_0_2px_rgba(34,197,94,0.15)]"
        type="email"
        id="email"
        placeholder="tenban@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <label className="text-[18px] font-medium" htmlFor="password">
        Mật khẩu
      </label>
      <input
        className="mb-2 p-2 border rounded-xl border-gray-500 transition-colors focus:border-green-500 focus:outline-none focus:shadow-[0_0_0_2px_rgba(34,197,94,0.15)]"
        type="password"
        id="password"
        placeholder="Ít nhất 8 kí tự"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl p-2 text-white font-semibold bg-primary/80 hover:bg-primary"
      >
        {loading ? "Đang đăng ký..." : "Tạo tài khoản"}
      </button>
      <div className="text-center">
        Đã có tài khoản?
        <a
          className="pl-2 text-primary underline"
          onClick={() => {
            setIsLogin(true);
          }}
        >
          Đăng nhập
        </a>
      </div>
    </form>
  );
}

export default RegisterForm;
