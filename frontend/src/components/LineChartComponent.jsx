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

const LineChartComponent = ({ data, dataKey, title, color = "#fa2c37" }) => {
  const formatted = [...(data || [])]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((item) => ({
      ...item,
      label: moment(item.date).format("Do MMM"),
    }));

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
      <h5 className="text-base font-semibold text-gray-800 mb-4">{title}</h5>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={formatted}>
          <CartesianGrid stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#6b7280" }} />
          <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
          <Tooltip formatter={(value) => `₹${addThousandsSeparator(value)}`} />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;