import { Link, Navigate, Outlet } from "react-router";
import { useAuth } from "~/contexts/AuthContext";

const ProtectRouter = () => {
  const { isAuthenticated, loading } = useAuth();
  // Đợi xác thực token hoàn tất
  if (loading) {
    return;
  }

  // Chưa đăng nhập thì chuyển về trang đăng nhập
  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  // Đã đăng nhập thì hiển thị trang con
  return <Outlet />;
};

export default ProtectRouter;
