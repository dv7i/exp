import React, { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

const Input = ({ value, onChange, label, placeholder, type = "text" }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-ink/70 mb-1">{label}</label>
      )}
      <div className="relative">
        <input
          type={isPassword ? (showPassword ? "text" : "password") : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 border border-ink/15 rounded-lg text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold/40 transition-colors bg-white text-ink"
        />
        {isPassword && (
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
