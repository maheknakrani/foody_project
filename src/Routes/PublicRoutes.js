// import React from 'react';
// import { checkLogin, getLoggedInUserRole } from '../helper/AuthHelper';
// import { ROLES } from '../Constant/CommonConstant';
// import { ADMIN_ROUTE, USER_ROUTE } from '../Constant/RouteConstant';
// import { Navigate, Outlet } from 'react-router-dom';

// function PublicRoutes(props) {
//     const isLoggedIn=checkLogin();
//     const  userRole=getLoggedInUserRole();
     
//     if(isLoggedIn)  return <Navigate to={userRole === ROLES.ADMIN ? ADMIN_ROUTE.DASHBOARD : USER_ROUTE.HOME} replace />
  
//     return <Outlet />
    
// }

// export default PublicRoutes;
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { ROLES } from "../Constant/CommonConstant";
import { ADMIN_ROUTE, USER_ROUTE } from "../Constant/RouteConstant";

function PublicRoutes() {
  // Get currentUser from Redux
  const currentUser = useSelector((state) => state.users.currentUser);

  // If logged in, redirect based on role
  if (currentUser) {
    return (
      <Navigate
        to={currentUser.role === ROLES.ADMIN ? ADMIN_ROUTE.DASHBOARD : USER_ROUTE.HOME}
        replace
      />
    );
  }

  // Otherwise, show the public page (Login, Register, etc.)
  return <Outlet />;
}

export default PublicRoutes;