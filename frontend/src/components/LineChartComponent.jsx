import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import moment from "moment";
import { addThousandsSeparator } from "../utils/helper";

const LineChartComponent = ({ data, dataKey, title, color = "#2F6B47" }) => {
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
        <LineChart data={formatted}>
          <CartesianGrid stroke="#15213B0d" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#15213B99" }} />
          <YAxis tick={{ fontSize: 11, fill: "#15213B99" }} />
          <Tooltip formatter={(value) => `₹${addThousandsSeparator(value)}`} />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            dot={{ r: 3 }}
            animationDuration={700}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;
