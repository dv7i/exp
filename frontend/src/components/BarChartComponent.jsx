import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import moment from "moment";
import { addThousandsSeparator } from "../utils/helper";

const BarChartComponent = ({ data, dataKey, xKey, title, color = "#15213B" }) => {
  const formatted = [...(data || [])]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((item) => ({
      ...item,
      label: moment(item.date).format("Do MMM"),
    }));

  return (
    <div className="lift-card paper-grain rise-in bg-white rounded-xl p-5 border border-ink/10 shadow-sm">
      <h5 className="font-display text-lg font-semibold text-ink mb-4">{title}</h5>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={formatted}>
          <CartesianGrid stroke="#15213B0d" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#15213B99" }} />
          <YAxis tick={{ fontSize: 11, fill: "#15213B99" }} />
          <Tooltip formatter={(value) => `₹${addThousandsSeparator(value)}`} />
          <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} animationDuration={700} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;
