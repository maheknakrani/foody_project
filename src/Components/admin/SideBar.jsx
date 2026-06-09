// import React from "react";
// import { NavLink } from "react-router-dom";
// import { ADMIN_ROUTE } from "../../Constant/RouteConstant";

// function Sidebar() {
//   return (
//     <div
//       className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark"
//       style={{ width: "260px", height: "100vh" }}
//     >
//       {/* Logo / Title */}
//       <a
//         href="/"
//         className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
//       >
//         <span className="fs-4 fw-bold">Admin Panel</span>
//       </a>

//       <hr />

//       {/* Menu Items */}
//       <ul className="nav nav-pills flex-column mb-auto">

//         {/* Dashboard */}
//         <li className="nav-item">
//           <NavLink to="/dashboard" className="nav-link text-white">
//             <i className="bi bi-speedometer2 me-2"></i>
//             Dashboard
//           </NavLink>
//         </li>

//         {/* User Dropdown */}
//         <li>
//           <a
//             className="nav-link text-white d-flex justify-content-between align-items-center"
//             data-bs-toggle="collapse"
//             href="#userMenu"
//             role="button"
//           >
//             <span>
//               <i className="bi bi-people me-2"></i>
//               User
//             </span>
//             <i className="bi bi-chevron-down"></i>
//           </a>

//           <div className="collapse" id="userMenu">
//             <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small ps-4">

//               <li>
//                 <NavLink to={ADMIN_ROUTE.USERLIST} className="nav-link text-white">
//                   <i className="bi bi-person-plus me-2"></i>
//                   Total User
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink to={ADMIN_ROUTE.UPDATEUSER} className="nav-link text-white">
//                   <i className="bi bi-pencil-square me-2"></i>
//                   Update User
//                 </NavLink>
//               </li>

//             </ul>
//           </div>
//         </li>

//         {/* Product Dropdown */}
//         <li>
//           <a
//             className="nav-link text-white d-flex justify-content-between align-items-center"
//             data-bs-toggle="collapse"
//             href="#productMenu"
//             role="button"
//           >
//             <span>
//               <i className="bi bi-box-seam me-2"></i>
//               Product
//             </span>
//             <i className="bi bi-chevron-down"></i>
//           </a>

//           <div className="collapse" id="productMenu">
//             <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small ps-4">

//               <li>
//                 <NavLink to={ADMIN_ROUTE.PRODUCT_ADD} className="nav-link text-white">
//                   <i className="bi bi-plus-square me-2"></i>
//                   Add Product
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink to={ADMIN_ROUTE.PRODUCT_LIST} className="nav-link text-white">
//                   <i className="bi bi-list me-2"></i>
//                   Product List
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink to={ADMIN_ROUTE.PRODUCT_UPDATE} className="nav-link text-white">
//                   <i className="bi bi-pencil-square me-2"></i>
//                   Update Product
//                 </NavLink>
//               </li>

//             </ul>
//           </div>
//         </li>

//       </ul>

//       <hr />

//       {/* Logout */}
//       <div>
//         <NavLink to="/login" className="nav-link text-white">
//           <i className="bi bi-box-arrow-right me-2"></i>
//           Logout
//         </NavLink>
//       </div>
//     </div>
//   );
// }

// export default Sidebar;
import React from "react";
import { NavLink } from "react-router-dom";
import { ADMIN_ROUTE } from "../../Constant/RouteConstant";

function Sidebar() {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3"
      style={{
        width: "260px",
        minHeight: "100vh",   // ensures full height even in flex
        boxSizing: "border-box",
        background: "linear-gradient(135deg, rgb(48, 58, 67), rgb(41, 56, 63))",
        // backgroundColor: "#CFD8DC", // fallback (optional)
        borderRight: "1px solid #d1d9e6",
      }}
    >
      {/* Logo / Title */}
      <a
        href="/"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none"
      >
        <span className="fs-4 fw-bold text-white">Admin Panel</span>
      </a>

      <hr style={{ borderColor: "#d1d9e6" }} />

      {/* Menu Items */}
      <ul className="nav nav-pills flex-column mb-auto">

        {/* Dashboard */}
        <li className="nav-item">
          <NavLink
            to="/dashboard"
            className="nav-link d-flex align-items-center mb-1 rounded"
            style={({ isActive }) => ({
              backgroundColor: isActive ? "#34495E" : "transparent", // green
              color: "white",
            })}
          >
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </NavLink>
        </li>

        {/* User Dropdown */}
        <li>
          <a
            className="nav-link d-flex justify-content-between align-items-center text-white mb-1"
            data-bs-toggle="collapse"
            href="#userMenu"
            role="button"
          >
            <span>
              <i className="bi bi-people me-2"></i>
              User
            </span>
            <i className="bi bi-chevron-down"></i>
          </a>

          <div className="collapse" id="userMenu">
            <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small ps-4">
              <li>
                <NavLink
                  to={ADMIN_ROUTE.USERLIST}
                  className="nav-link mb-1 rounded d-flex align-items-center"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? "#34495E" : "transparent",
                    color: "white",
                  })}
                >
                  <i className="bi bi-person-plus me-2"></i>
                  Total User
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={ADMIN_ROUTE.UPDATEUSER}
                  className="nav-link mb-1 rounded d-flex align-items-center"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? "#34495E" : "transparent",
                    color: "white",
                  })}
                >
                  <i className="bi bi-pencil-square me-2"></i>
                  Update User
                </NavLink>
              </li>
            </ul>
          </div>
        </li>

        {/* Product Dropdown */}
        <li>
          <a
            className="nav-link d-flex justify-content-between align-items-center text-white mb-1"
            data-bs-toggle="collapse"
            href="#productMenu"
            role="button"
          >
            <span>
              <i className="bi bi-box-seam me-2"></i>
              Product
            </span>
            <i className="bi bi-chevron-down"></i>
          </a>

          <div className="collapse" id="productMenu">
            <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small ps-4">
              <li>
                <NavLink
                  to={ADMIN_ROUTE.PRODUCT_ADD}
                  className="nav-link mb-1 rounded d-flex align-items-center"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? "#34495E" : "transparent",
                    color: "white",
                  })}
                >
                  <i className="bi bi-plus-square me-2"></i>
                  Add Product
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={ADMIN_ROUTE.PRODUCT_LIST}
                  className="nav-link mb-1 rounded d-flex align-items-center"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? "#34495E" : "transparent",
                    color: "white",
                  })}
                >
                  <i className="bi bi-list me-2"></i>
                  Product List
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={ADMIN_ROUTE.PRODUCT_UPDATE}
                  className="nav-link mb-1 rounded d-flex align-items-center"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? "#34495E" : "transparent",
                    color: "white",
                  })}
                >
                  <i className="bi bi-pencil-square me-2"></i>
                  Update Product
                </NavLink>
              </li>
            </ul>
          </div>
        </li>

      </ul>

      <hr style={{ borderColor: "#d1d9e6" }} />

      {/* Logout */}
      <div>
        <NavLink
          to="/login"
          className="nav-link text-dark d-flex align-items-center"
        >
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;