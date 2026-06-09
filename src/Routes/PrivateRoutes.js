import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { AUTH_ROUTE } from "../Constant/RouteConstant";

const PrivateRoutes = ({ role }) => {
  const { loginUser, isLoggedIn } = useSelector((state) => state.users);

  // ❌ Not logged in
  if (!isLoggedIn) {
    return <Navigate to={AUTH_ROUTE.LOGIN} replace />;
  }

  // ❌ Role mismatch
  if (role && loginUser?.role !== role) {
    return <Navigate to={AUTH_ROUTE.LOGIN} replace />;
  }

  // ✅ Allowed
  return <Outlet />;
};

export default PrivateRoutes;