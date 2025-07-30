import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BarChartProps {
  data: { [key: string]: number };
  dataKey: string;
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

const CustomBarChart: React.FC<BarChartProps> = ({ data, dataKey }) => {
  const chartData = Object.entries(data).map(([name, value]) => ({
    name,
    [dataKey]: value,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={chartData}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        {chartData.map((entry, index) => (
          <Bar key={`bar-${index}`} dataKey={dataKey} fill={COLORS[index % COLORS.length]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CustomBarChart;
