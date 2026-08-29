import React, { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LuLayoutDashboard, LuWalletMinimal, LuTrendingDown, LuLogOut } from "react-icons/lu";
import { AuthContext } from "../context/AuthContext";

const menuItems = [
  { label: "Dashboard", icon: LuLayoutDashboard, path: "/dashboard" },
  { label: "Income", icon: LuWalletMinimal, path: "/income" },
  { label: "Expense", icon: LuTrendingDown, path: "/expense" },
];

const Sidebar = () => {
  const { user, clearUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    clearUser();
    navigate("/login");
  };

  return (
    <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200 hidden md:flex flex-col justify-between sticky top-[61px]">
      <div className="p-5">
        <div className="flex flex-col items-center gap-2 mb-8 mt-2">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-semibold text-primary">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <p className="text-sm font-medium text-gray-800">{user?.fullName}</p>
        </div>

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-2.5 mx-5 mb-5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
      >
        <LuLogOut size={18} />
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
