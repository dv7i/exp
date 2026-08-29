import React, { useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import Sidebar from "./Sidebar";

const Navbar = ({ activeMenu }) => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="sticky top-0 z-30 bg-white border-b border-gray-200 flex items-center gap-4 px-5 py-3">
      <button
        className="md:hidden text-gray-700"
        onClick={() => setOpenMenu(!openMenu)}
      >
        {openMenu ? <LuX size={22} /> : <LuMenu size={22} />}
      </button>
      <h2 className="text-lg font-semibold text-gray-800">Expense Tracker</h2>

      {openMenu && (
        <div className="fixed top-[57px] left-0 z-30 bg-white w-64 md:hidden shadow-lg">
          <Sidebar activeMenu={activeMenu} />
        </div>
      )}
    </div>
  );
};

export default Navbar;
