import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// You can later pass filtered data via props
const chartData = [
  { date: "2022-01-01", value: 12.4 },
  { date: "2022-01-05", value: 13.2 },
  { date: "2022-01-10", value: 13.5 },
];

const LineChartComponent = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Hemoglobin Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;
