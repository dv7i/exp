import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#fbfbfc]">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-5 md:p-6">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
