import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
//   const token = localStorage.getItem("token");
  const {token} = useSelector((state) => state.auth)
  // const pooraObjTokenKeAbbu = useSelector((state) => state.auth)
  // console.log(pooraObjTokenKeAbbu)

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;