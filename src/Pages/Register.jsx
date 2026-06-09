

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AUTH_ROUTE } from "../Constant/RouteConstant";
import { ROLES } from "../Constant/CommonConstant";
import { generateUniqId } from "../helper/DataGeneratHelper";
import { useDispatch, useSelector } from "react-redux";
import { userAdd } from "../redux/Slice/userSlice";

function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const users = useSelector((state) => state.users.list || []);
  const [preview, setPreview] = useState(null);

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      profile: null,
      password: "",
      confirmPassword: "",
    },

    validationSchema: Yup.object({
      fullName: Yup.string().min(3).required("Full Name is required"),
      email: Yup.string().email().required("Email is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone is required"),
      profile: Yup.mixed().required("Profile image required"),
      password: Yup.string().min(6).required("Password required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password required"),
    }),

    // onSubmit: async (values, { resetForm }) => {
    //   // EMAIL CHECK FROM REDUX STATE
    //   const isExist = users.find((u) => u.email === values.email);

    //   if (isExist) {
    //     toast.error("Email already registered ❌");
    //     return;
    //   }

    //   dispatch(
    //     userAdd({
    //       id: generateUniqId(),
    //       ...values,
    //       role: ROLES.USER,
    //     })
    //   );


    //   toast.success("Registration successful 🎉");

    //   resetForm();
    //   setPreview(null);
    //   navigate(AUTH_ROUTE.LOGIN);
    // },
    onSubmit: async (values, { resetForm }) => {
      try {
        if (!values.profile) {
          toast.error("Please upload profile image ❌");
          return;
        }
        await dispatch(userAdd({
          fullName: values.fullName,
          email: values.email,
          password: values.password,
          mobile: values.phone,
          profileImage: values.profile,   // ✅ FIXED
          role: ROLES.USER,
          lastLoginTime: ""
        })).unwrap();

        toast.success("Registration successful 🎉");

        setTimeout(() => {
          navigate(AUTH_ROUTE.LOGIN);
        }, 500);

        resetForm();

      } catch (error) {
        toast.error(error.message);
      }
    }
  });

  //  IMAGE UPLOAD
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    formik.setFieldTouched("profile", true);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue("profile", reader.result);
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <ToastContainer />

      <div
        className="container-fluid d-flex justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #e0f7fa, #f1f8e9)",
        }}
      >
        <div
          className="row shadow-lg rounded-4 overflow-hidden w-100"
          style={{ maxWidth: "900px" }}
        >
          {/* LEFT */}
          <div className="col-12 col-md-6 bg-white p-4 p-md-5">
            <h4 className="fw-bold mb-3 text-center">Create Account</h4>

            <form onSubmit={formik.handleSubmit}>
              
              {/* PROFILE */}
              <div className="text-center mb-3">
                <label style={{ cursor: "pointer" }}>
                  <img
                    src={
                      preview ||
                      "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    }
                    alt="profile"
                    style={{
                      width: "90px",
                      height: "90px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid #1abc9c",
                    }}
                  />
                  <input type="file" hidden onChange={handleImageChange} />
                </label>

                {formik.touched.profile && formik.errors.profile && (
                  <div className="text-danger small">
                    {formik.errors.profile}
                  </div>
                )}
              </div>

              {/* FULL NAME */}
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Full Name"
                {...formik.getFieldProps("fullName")}
              />
              <small className="text-danger">
                {formik.touched.fullName && formik.errors.fullName}
              </small>

              {/* EMAIL */}
              <input
                type="email"
                className="form-control mt-2"
                placeholder="Email"
                {...formik.getFieldProps("email")}
              />
              <small className="text-danger">
                {formik.touched.email && formik.errors.email}
              </small>

              {/* PHONE */}
              <input
                type="text"
                className="form-control mt-2"
                placeholder="Phone"
                {...formik.getFieldProps("phone")}
              />
              <small className="text-danger">
                {formik.touched.phone && formik.errors.phone}
              </small>

              {/* PASSWORD */}
              <input
                type="password"
                className="form-control mt-2"
                placeholder="Password"
                {...formik.getFieldProps("password")}
              />
              <small className="text-danger">
                {formik.touched.password && formik.errors.password}
              </small>

              {/* CONFIRM PASSWORD */}
              <input
                type="password"
                className="form-control mt-2"
                placeholder="Confirm Password"
                {...formik.getFieldProps("confirmPassword")}
              />
              <small className="text-danger">
                {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword}
              </small>

              <button className="btn btn-success w-100 mt-3">
                Register
              </button>

              <p className="text-center mt-3">
                Already have an account?{" "}
                <Link to={AUTH_ROUTE.LOGIN}>Login</Link>
              </p>
            </form>
          </div>

          {/* RIGHT */}
          <div className="col-md-6 d-none d-md-flex justify-content-center align-items-center bg-success text-white">
            <h3>Welcome 🚀</h3>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;