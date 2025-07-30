import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface LanguagePieChartProps {
  data: { [key: string]: number };
}

const COLORS = [
  "#8884d8", // A shade of purple
  "#82ca9d", // A shade of green
  "#ffc658", // A shade of yellow/orange
  "#ff7300", // A shade of orange
  "#a4de6c", // A shade of light green
  "#d0ed57", // A shade of lime green
  "#83a6ed", // A shade of blue
  "#8dd1e1", // A shade of cyan
];

const LanguagePieChart: React.FC<LanguagePieChartProps> = ({ data }) => {
  const chartData = Object.entries(data).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent = 0 }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        {/* Tooltip removed */}
        {/* Removed Legend */}
      </PieChart>
    </ResponsiveContainer>
  );
};

export default LanguagePieChart;
