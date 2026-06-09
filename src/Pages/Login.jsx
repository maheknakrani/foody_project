

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

import { useDispatch } from "react-redux";
import {  setLoginUser } from "../redux/Slice/userSlice"; // NEW

import { ADMIN_ROUTE, USER_ROUTE } from "../Constant/RouteConstant";
import { ROLES } from "../Constant/CommonConstant";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email required"),
      password: Yup.string().min(6, "Min 6 chars").required("Password required"),
    }),

    // UPDATED LOGIN LOGIC
    // onSubmit: async (values, { resetForm }) => {
    //   try {
    //     const user = await dispatch(loginUser(values)).unwrap();

    //     toast.success("Login successful");

    //     // ROLE BASED REDIRECT
    //     if (user.role?.toLowerCase() === ROLES.ADMIN.toLowerCase()) {
    //       navigate(ADMIN_ROUTE.DASHBOARD);
    //     } else {
    //       navigate(USER_ROUTE.HOME);
    //     }

    //     resetForm();
    //   } catch (err) {
    //     toast.error(err || "Login failed");
    //   }
    // },
    onSubmit: async (values) => {
      try {
        const snap = await getDocs(collection(db, "users"));

        const users = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        const user = users.find(
          (u) =>
            !u.isDeleted &&
            (u.email || u.EMAIL)?.trim() === values.email.trim() &&
            (u.password || u.PASSWORD)?.toString() === values.password.toString()
        );

        if (!user) {
          toast.error("Invalid email or password ❌");
          return;
        }
        dispatch(setLoginUser(user)); 
        toast.success("Login successful 🎉");

        // const role = user.role || user.ROLE;

        // navigate(
        //   role === ROLES.ADMIN
        //     ? ADMIN_ROUTE.DASHBOARD
        //     : USER_ROUTE.HOME
        // );
        const role = (user.role || user.ROLE || "").toLowerCase();

navigate(
  role === ROLES.ADMIN.toLowerCase()
    ? ADMIN_ROUTE.DASHBOARD
    : USER_ROUTE.HOME
);

      } catch (error) {
        console.log(error);
        toast.error("Login failed ❌");
      }
    }
  });

  return (
    <>
      <ToastContainer />

      <div
        className="container-fluid d-flex align-items-center justify-content-center"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #e0f7fa, #f1f8e9)",
        }}
      >
        <div
          className="row shadow-lg rounded-4 overflow-hidden w-100"
          style={{ maxWidth: "900px" }}
        >
          {/* LEFT SIDE */}
          <div className="col-12 col-md-6 bg-white p-4 p-md-5">
            <h3 className="fw-bold mb-3">Login</h3>

            <form onSubmit={formik.handleSubmit}>
              {/* Email */}
              <div className="mb-2">
                <input
                  type="email"
                  name="email"
                  className={`form-control rounded-pill px-4 py-2 ${
                    formik.touched.email && formik.errors.email
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Email"
                  {...formik.getFieldProps("email")}
                />
                <div style={{ minHeight: "18px" }}>
                  {formik.touched.email && formik.errors.email && (
                    <small className="text-danger">
                      {formik.errors.email}
                    </small>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="mb-1 position-relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className={`form-control rounded-pill px-4 py-2 pe-5 ${
                    formik.touched.password && formik.errors.password
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Password"
                  {...formik.getFieldProps("password")}
                />

                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                  }}
                >
                  {showPassword ? <FaEye /> : <FaEyeSlash />}
                </span>
              </div>

              <div style={{ minHeight: "12px" }}>
                {formik.touched.password && formik.errors.password && (
                  <small className="text-danger">
                    {formik.errors.password}
                  </small>
                )}
              </div>

              {/* Forgot Password */}
              <div className="text-end mb-3">
                <Link to="/forgot-password" style={{ fontSize: "13px" }}>
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="btn w-100 text-white mb-3 rounded-pill"
                style={{ backgroundColor: "#1abc9c" }}
              >
                Sign In
              </button>

              {/* Divider */}
              <div className="text-center mb-3">
                <small className="text-muted">OR</small>
              </div>

              {/* Google Login */}
              <button
                type="button"
                className="btn w-100 border d-flex align-items-center justify-content-center gap-2 rounded-pill"
                onClick={() => toast.info("Google login coming soon 🚀")}
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
                  width="18"
                  alt="google"
                />
                Continue with Google
              </button>

              {/* Signup */}
              <p className="text-center mt-2">
                Don't have an account? <Link to="/register">Signup</Link>
              </p>
            </form>
          </div>

          {/* RIGHT SIDE */}
          <div
            className="col-md-6 d-none d-md-flex flex-column justify-content-center align-items-center text-center text-white p-4"
            style={{
              background: "linear-gradient(135deg, #1abc9c, #16a085)",
            }}
          >
            <h4 className="fw-bold mb-3">Welcome back!</h4>
            <p>We are happy to see you again 💚</p>

            <Link
              to="/register"
              className="btn btn-outline-light mt-3 px-4 rounded-pill"
            >
              Signup
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

