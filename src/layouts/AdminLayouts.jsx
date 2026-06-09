import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/admin/SideBar";
import TopBar from "../Components/admin/TopBar";
import { LanguageProvider } from "../context/LanguageContext";

function AdminLayouts() {
  return (
    <LanguageProvider>
    <div className="d-flex">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-grow-1 bg-light" style={{ minHeight: "100vh" }}>
        
        {/* TopBar */}
        <TopBar />

        {/* Page Content will render here */}
        <div className="container-fluid p-4">
          <Outlet />
        </div>

      </div>
    </div>
    </LanguageProvider>
  );
}

export default AdminLayouts;