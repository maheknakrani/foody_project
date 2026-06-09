import React, { useState } from "react";
import { FaBell, FaSearch, FaUserCircle, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function TopBar() {
  const { language, setLanguage } = useLanguage();
  // const { language } = useLanguage();

  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const loggedUser = JSON.parse(localStorage.getItem("_login_user"));

  const handleLogout = () => {
    localStorage.removeItem("_login_flag");
    localStorage.removeItem("_login_user");
    navigate("/");
  };

  return (
    <div
      className="d-flex justify-content-between align-items-center px-4 py-2 shadow-sm bg-white"
      style={{ height: "70px" }}
    >
  <h2>
  {language === "en" && "Welcome"}
  {language === "hi" && "स्वागत है"}
  {language === "gu" && "સ્વાગત છે"}
</h2>
      {/* LEFT SIDE - SEARCH */}
      <div className="position-relative" style={{ width: "300px" }}>
        <FaSearch
          style={{
            position: "absolute",
            top: "50%",
            left: "15px",
            transform: "translateY(-50%)",
            color: "#888",
          }}
        />
        <input
          type="text"
          placeholder="Search..."
          className="form-control rounded-pill ps-5"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="d-flex align-items-center gap-4 position-relative">

        {/* 🌐 Language Dropdown */}
        <div className="position-relative">
        <select
  className="form-select form-select-sm rounded-pill"
  style={{ width: "120px", cursor: "pointer" }}
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
  <option value="en">English</option>
  <option value="hi">हिंदी</option>
  <option value="gu">ગુજરાતી</option>
</select>
        </div>
        {/* Notification */}
        <div style={{ cursor: "pointer", position: "relative" }}>
          <FaBell size={18} />
          <span
            style={{
              position: "absolute",
              top: "-5px",
              right: "-8px",
              background: "red",
              color: "white",
              fontSize: "10px",
              borderRadius: "50%",
              padding: "3px 6px",
            }}
          >
            3
          </span>
        </div>

        {/* Profile Section */}
        <div
          className="d-flex align-items-center gap-2"
          style={{ cursor: "pointer" }}
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <FaUserCircle size={28} />
          <span className="fw-semibold">
            {loggedUser?.email?.split("@")[0] || "Admin"}
          </span>
        </div>

        {/* Dropdown */}
        {dropdownOpen && (
          <div
            className="position-absolute bg-white shadow rounded p-2"
            style={{
              right: 0,
              top: "60px",
              width: "180px",
              zIndex: 1000,
            }}
          >
            <div className="dropdown-item d-flex align-items-center gap-2 py-2">
              <FaUserCircle /> Profile
            </div>

            <div className="dropdown-item d-flex align-items-center gap-2 py-2">
              <FaCog /> Settings
            </div>

            <div
              className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger"
              onClick={handleLogout}
              style={{ cursor: "pointer" }}
            >
              <FaSignOutAlt /> Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TopBar;