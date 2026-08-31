import React from "react";
import { LuTrash2, LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import moment from "moment";
import { addThousandsSeparator } from "../utils/helper";

const TransactionItem = ({ item, type, onDelete }) => {
  const isIncome = type === "income";

  return (
    <div className="flex items-center justify-between py-3 group transition-colors hover:bg-ink/[0.02] rounded-lg px-2 -mx-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-ink/5 flex items-center justify-center text-lg">
          {item.icon || (isIncome ? "💰" : "💸")}
        </div>
        <div>
          <p className="text-sm font-medium text-ink font-display">
            {isIncome ? item.source : item.category}
          </p>
          <p className="text-xs text-ink/40">{moment(item.date).format("Do MMM YYYY")}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`ledger-figure flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full ${
            isIncome ? "bg-moss/10 text-moss" : "bg-rust/10 text-rust"
          }`}
        >
          {isIncome ? <LuTrendingUp size={14} /> : <LuTrendingDown size={14} />}
          {isIncome ? "+" : "-"}₹{addThousandsSeparator(item.amount)}
        </span>
        {onDelete && (
          <button
            onClick={() => onDelete(item._id)}
            className="text-ink/20 hover:text-rust opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <LuTrash2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;
