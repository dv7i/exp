import React from "react";
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { addThousandsSeparator } from "../utils/helper";

const COLORS = ["#15213B", "#2F6B47", "#A83D2C"];

const FinanceOverviewChart = ({ totalBalance, totalIncome, totalExpense }) => {
  const data = [
    { name: "Total Balance", amount: totalBalance },
    { name: "Total Income", amount: totalIncome },
    { name: "Total Expense", amount: totalExpense },
  ];

  return (
    <div className="lift-card paper-grain rise-in bg-white rounded-xl p-5 border border-ink/10 shadow-sm">
      <h5 className="font-display text-lg font-semibold text-ink mb-4">Financial Overview</h5>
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
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₹${addThousandsSeparator(value)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-center text-sm text-ink/50 mt-2">
        Total Balance:{" "}
        <span className="ledger-figure font-semibold text-ink border-b-2 border-gold/50">
          ₹{addThousandsSeparator(totalBalance)}
        </span>
      </p>
    </div>
  );
};

export default FinanceOverviewChart;
