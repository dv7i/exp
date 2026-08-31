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
    <div className="w-64 h-[calc(100vh-61px)] bg-ink text-paper border-r border-ink hidden md:flex flex-col justify-between sticky top-[61px]">
      <div className="p-5">
        <div className="flex flex-col items-center gap-2 mb-8 mt-2">
          <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center font-display text-2xl font-semibold text-gold">
            {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <p className="text-sm font-medium text-paper/90 font-display">{user?.fullName}</p>
        </div>

        <nav className="flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-paper/10 text-gold"
                    : "text-paper/60 hover:bg-paper/5 hover:text-paper/90"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] bg-gold rounded-r" />
                )}
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-2.5 mx-5 mb-5 rounded-lg text-sm font-medium text-rust/90 hover:bg-rust/10 transition-colors"
      >
        <LuLogOut size={18} />
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
