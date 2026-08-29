import React from "react";
import { addThousandsSeparator } from "../utils/helper";

const InfoCard = ({ icon, label, value, color }) => {
  return (
    <div className="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center text-xl text-white"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-xl font-semibold text-gray-800">
          ₹{addThousandsSeparator(value)}
        </p>
      </div>
    </div>
  );
};

export default InfoCard;
