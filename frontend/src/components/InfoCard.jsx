import React from "react";
import { addThousandsSeparator } from "../utils/helper";
import { useCountUp } from "../utils/useCountUp";

const InfoCard = ({ icon, label, value, color, delay = 0 }) => {
  const animatedValue = useCountUp(value || 0);

  return (
    <div
      className="lift-card paper-grain rise-in relative overflow-hidden bg-white rounded-xl p-5 border border-ink/10 shadow-sm"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl text-white shrink-0"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50 font-medium mb-0.5">
            {label}
          </p>
          <p className="ledger-figure text-2xl font-semibold text-ink">
            ₹{addThousandsSeparator(animatedValue)}
          </p>
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 h-[3px] w-full"
        style={{ backgroundColor: color, opacity: 0.5 }}
      />
    </div>
  );
};

export default InfoCard;
