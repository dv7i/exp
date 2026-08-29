import React from "react";
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { addThousandsSeparator } from "../utils/helper";

const COLORS = ["#875cf5", "#fa2c37", "#ff6900"];

const FinanceOverviewChart = ({ totalBalance, totalIncome, totalExpense }) => {
  const data = [
    { name: "Total Balance", amount: totalBalance },
    { name: "Total Income", amount: totalIncome },
    { name: "Total Expense", amount: totalExpense },
  ];

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
      <h5 className="text-base font-semibold text-gray-800 mb-4">Financial Overview</h5>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={3}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₹${addThousandsSeparator(value)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-center text-sm text-gray-500 mt-2">
        Total Balance:{" "}
        <span className="font-semibold text-gray-800">
          ₹{addThousandsSeparator(totalBalance)}
        </span>
      </p>
    </div>
  );
};

export default FinanceOverviewChart;
