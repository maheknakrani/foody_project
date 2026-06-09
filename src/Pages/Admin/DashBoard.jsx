import React from "react";
import { useSelector } from "react-redux";

function DashBoard() {
  // const user = JSON.parse(localStorage.getItem("_login_user"));
  const currentUser = useSelector((state) => state.users.currentUser);
  return (
   

        <main>
          <div className="container-fluid">
            {/* Welcome section */}
            <div className="card shadow border-0 rounded-4 mb-5 overflow-hidden">
              <div
                className="card-body text-white p-5"
                style={{
                //   background: "linear-gradient(135deg,rgb(33, 215, 103) 0%,rgb(207, 220, 27) 100%)",
                }}
              >
                {/* <h1 className="display-5 fw-bold mb-3">Welcome { user.name}!!</h1> */}
                <h1 className="display-5 fw-bold mb-3">Welcome, {currentUser?.name || "Guest"}</h1>
                <p className="lead mb-0 opacity-90">
                  Manage users, track activity, and configure system settings with ease.
                </p>
              </div>
            </div>

            {/* Example quick stats cards */}
            <div className="row g-4 ">
              <div className="col-md-6 col-xl-3">
                <div className="card shadow border-0 rounded-4 h-100">
                  <div className="card-body">
                    <h5 className="text-muted fw-semibold mb-1">Total Users</h5>
                    <h2 className="fw-bold text-primary mb-0">1,284</h2>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-xl-3">
                <div className="card shadow border-0 rounded-4 h-100">
                  <div className="card-body">
                    <h5 className="text-muted fw-semibold mb-1">Active Sessions</h5>
                    <h2 className="fw-bold text-success mb-0">342</h2>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-xl-3">
                <div className="card shadow border-0 rounded-4 h-100">
                  <div className="card-body">
                    <h5 className="text-muted fw-semibold mb-1">Pending Updates</h5>
                    <h2 className="fw-bold text-warning mb-0">17</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </main>

  

  );
}

export default DashBoard;