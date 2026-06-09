

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AUTH_ROUTE, USER_ROUTE } from "../Constant/RouteConstant";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, userDelete } from "../redux/Slice/userSlice";
// import { logoutUser } from "../redux/Slice/userSlice";


function Header() {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loginUser: user, isLoggedIn } = useSelector((state) => state.users) || {};

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete your account?");

    if (!confirmDelete) return;

    try {
      await dispatch(userDelete(user.id)).unwrap();
      dispatch(logoutUser());
      navigate(AUTH_ROUTE.LOGIN);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <header>

        <div className="container-fluid fixed-top px-0">

          {/* Top bar */}
          <div className="top-bar row gx-0 align-items-center d-none d-lg-flex">
            <div className="col-lg-6 px-5 text-start">
              <small>
                <i className="fa fa-map-marker-alt me-2"></i>
                123 Street, New York, USA
              </small>

              <small className="ms-4">
                <i className="fa fa-envelope me-2"></i>
                info@example.com
              </small>
            </div>

            <div className="col-lg-6 px-5 text-end">
              <small>Follow us:</small>

              <a className="text-body ms-3" href="#">
                <i className="fab fa-facebook-f"></i>
              </a>

              <a className="text-body ms-3" href="#">
                <i className="fab fa-twitter"></i>
              </a>

              <a className="text-body ms-3" href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>

              <a className="text-body ms-3" href="#">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Navbar */}
          <nav className="navbar navbar-expand-lg navbar-light py-lg-0 px-lg-5">

            <Link to="/" className="navbar-brand ms-4 ms-lg-0">
              <h1 className="fw-bold m-0" style={{ color: "var(--primary)" }}>
                F<span style={{ color: "var(--secondary)" }}>oo</span>dy
              </h1>
            </Link>

            <button
              type="button"
              className="navbar-toggler me-4"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarCollapse">

              {/* Menu */}
              <div className="navbar-nav ms-auto p-4 p-lg-0">

                <Link to={USER_ROUTE.HOME} className="nav-item nav-link active">
                  Home
                </Link>

                <Link to={USER_ROUTE.ABOUTUS} className="nav-item nav-link">
                  About Us
                </Link>

                <Link to={USER_ROUTE.PRODUCTS} className="nav-item nav-link">
                  Products
                </Link>

                <div className="nav-item dropdown">
                  <Link
                    to="/Pages"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Pages
                  </Link>

                  <div className="dropdown-menu m-0">
                    <Link to="/blog" className="dropdown-item">Blog Grid</Link>
                    <Link to="/features" className="dropdown-item">Our Features</Link>
                    <Link to="/testinomial" className="dropdown-item">Testimonial</Link>
                    <Link to="/error" className="dropdown-item">404 Error</Link>
                  </div>
                </div>

                <Link to="/ContactUs" className="nav-item nav-link">
                  Contact Us
                </Link>

              </div>

              {/* Right icons */}
              <div className="d-none d-lg-flex ms-2">

                {/* Profile dropdown */}
                <div className="nav-item dropdown ms-3 position-relative">

                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="btn-sm-square bg-white rounded-circle dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    <small className="fa fa-user text-body"></small>
                  </a>

                  <div
                    className="dropdown-menu dropdown-menu-end p-3 shadow"
                    style={{ minWidth: "230px", right: 0 }}
                  >

                    <h6 className="fw-bold mb-3">Profile</h6>

                    <div className="d-flex justify-content-center mb-2">
                      <img
                        src={user?.profileImage || "/default-profile.png"}
                        alt="Profile"
                        className="rounded-circle"
                        style={{ width: "50px", height: "50px" }}
                      />
                    </div>

                    <p className="mb-1"><strong>Name:</strong> {user.fullName || user.fullName || "-"}</p>
                    <p className="mb-1"><strong>Email:</strong> {user.email || "-"}</p>
                    <p className="mb-1"><strong>Mobile:</strong> {user.mobile || user.phone || "-"}</p>
                    <p className="mb-1"><strong>Last Login:</strong> {user.lastLogin || "-"}</p>
                    <p className="mb-3"><strong>Created At:</strong> {user.createdAt || "-"}</p>

                    {/* ACTION BUTTONS */}
                    <div className="d-grid gap-2">

                      {/* View Profile */}
                      {/* <Link
                        to="/profile"
                        className="btn btn-sm btn-primary"
                      >
                        View Profile
                      </Link> */}

                      {/* Logout */}
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => {
                          dispatch(logoutUser());
                          navigate(AUTH_ROUTE.LOGIN);
                        }}
                      >
                        Logout
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={handleDeleteAccount}
                      >
                        Delete Account
                      </button>
                    </div>

                  </div>

                </div>

                <a className="btn-sm-square bg-white rounded-circle ms-3" href="#">
                  <small className="fa fa-shopping-bag text-body"></small>
                </a>

              </div>

            </div>

            <a className="btn-sm-square bg-white rounded-circle ms-3" href="#">
              <small className="fa fa-search text-body"></small>
            </a>

          </nav>

        </div>

      </header>

    </>
  );
}

export default Header;