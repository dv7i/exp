import React, { useState } from "react";
import { LuMenu, LuX, LuBookOpen } from "react-icons/lu";
import Sidebar from "./Sidebar";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="sticky top-0 z-30 bg-ink border-b border-gold/20 flex items-center gap-3 px-5 py-3.5">
      <button
        className="md:hidden text-paper"
        onClick={() => setOpenMenu(!openMenu)}
      >
        {openMenu ? <LuX size={22} /> : <LuMenu size={22} />}
      </button>
      <LuBookOpen className="text-gold" size={20} />
      <h2 className="font-display text-lg font-semibold text-paper tracking-wide">
  SmartSpend <span className="text-gold">–</span> The Ledger
      </h2>

      {openMenu && (
        <div className="fixed top-[61px] left-0 z-30 w-64 md:hidden shadow-lg">
          <Sidebar />
        </div>
      )}
    </div>
  );
};

export default Navbar;
