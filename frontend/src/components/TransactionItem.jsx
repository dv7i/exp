import React from "react";
import { LuTrash2, LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import moment from "moment";
import { addThousandsSeparator } from "../utils/helper";

const TransactionItem = ({ item, type, onDelete }) => {
  const isIncome = type === "income";

  return (
    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
          {item.icon || (isIncome ? "💰" : "💸")}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-800">
            {isIncome ? item.source : item.category}
          </p>
          <p className="text-xs text-gray-400">{moment(item.date).format("Do MMM YYYY")}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full ${
            isIncome ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
          }`}
        >
          {isIncome ? <LuTrendingUp size={14} /> : <LuTrendingDown size={14} />}
          {isIncome ? "+" : "-"}₹{addThousandsSeparator(item.amount)}
        </span>
        {onDelete && (
          <button
            onClick={() => onDelete(item._id)}
            className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <LuTrash2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;
