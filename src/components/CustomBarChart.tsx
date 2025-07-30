import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, TooltipContentProps } from 'recharts';
import type { Payload } from 'recharts/types/component/DefaultTooltipContent';

// Define proper types for our chart data
interface ChartDataItem {
  name: string;
  [key: string]: string | number;
}

// Custom tooltip component that adapts to theme using Tailwind CSS
const ThemedTooltip = ({ active, payload = [], label }: TooltipContentProps<number, string>) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 px-3 py-2 shadow-lg">
      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1">{label}</p>
      {payload.map((entry: Payload<number, string>, idx: number) => (
        <div key={idx} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: entry.color }}></span>
          <span className="text-xs text-zinc-700 dark:text-zinc-300">{entry.name}: {entry.value}</span>
        </div>
      ))}
    </div>
  );
};

interface BarChartProps {
  data: { [key: string]: number };
  dataKey: string;
  showTooltip?: boolean;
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

const CustomBarChart: React.FC<BarChartProps> = ({ data, dataKey, showTooltip = false }) => {
  const chartData = Object.entries(data).map(([name, value], index) => ({
    name,
    [dataKey]: value,
    fill: COLORS[index % COLORS.length],
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={chartData}
        margin={{
          top: 90,
          right: 60,
          left: 20,
          bottom: 90,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
          angle={Array.isArray(chartData) && chartData.length > 0 && typeof chartData[0].name === 'string' && chartData[0].name.length > 3 ? -45 : 0}
          textAnchor={Array.isArray(chartData) && chartData.length > 0 && typeof chartData[0].name === 'string' && chartData[0].name.length > 3 ? 'end' : 'middle'}
          tickFormatter={(name) => {
            // For day-wise chart, abbreviate days
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const abbr = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const idx = days.indexOf(name);
            if (idx !== -1) return abbr[idx];
            return name;
          }}
        />
        <YAxis />
        {showTooltip && <Tooltip content={ThemedTooltip} />}
        <Bar dataKey={dataKey} fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CustomBarChart;
