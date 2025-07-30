import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, startOfWeek, startOfMonth, addDays, addWeeks, addMonths, differenceInDays } from 'date-fns';
import useIsMobile from '@/lib/useIsMobile';

interface TimeLineChartProps {
  data: { [key: string]: number };
  dataKey: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    name: string;
    color: string;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-background border border-border rounded-lg shadow-lg">
        <p className="label">{`${label} : ${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};

const TimeLineChart: React.FC<TimeLineChartProps> = ({ data, dataKey }) => {
  const isMobile = useIsMobile();
  const sortedDates = Object.keys(data).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  if (sortedDates.length === 0) {
    return null;
  }

  const startDate = new Date(sortedDates[0]);
  const endDate = new Date();
  const dayDifference = differenceInDays(endDate, startDate);

  let aggregation = 'daily';
  if (dayDifference > 365) { // More than a year
    aggregation = 'monthly';
  } else if (dayDifference > 30) { // More than a month
    aggregation = 'weekly';
  }

  const aggregatedData: { [key: string]: number } = {};

  for (const dateString in data) {
    const date = new Date(dateString);
    let key = '';
    if (aggregation === 'monthly') {
      key = format(startOfMonth(date), 'yyyy-MM');
    } else if (aggregation === 'weekly') {
      key = format(startOfWeek(date), 'yyyy-MM-dd');
    } else {
      key = dateString;
    }
    aggregatedData[key] = (aggregatedData[key] || 0) + data[dateString];
  }

  const chartData = [];
  let currentDate = aggregation === 'monthly' ? startOfMonth(startDate) : (aggregation === 'weekly' ? startOfWeek(startDate) : startDate);

  while (currentDate <= endDate) {
    let key = '';
    let displayFormat = '';
    if (aggregation === 'monthly') {
      key = format(currentDate, 'yyyy-MM');
      displayFormat = 'MMM yyyy';
    } else if (aggregation === 'weekly') {
      key = format(currentDate, 'yyyy-MM-dd');
      displayFormat = 'MMM d, yyyy';
    } else {
      key = format(currentDate, 'yyyy-MM-dd');
      displayFormat = 'MMM d';
    }

    chartData.push({
      date: format(currentDate, displayFormat),
      [dataKey]: aggregatedData[key] || 0,
    });

    if (aggregation === 'monthly') {
      currentDate = addMonths(currentDate, 1);
    } else if (aggregation === 'weekly') {
      currentDate = addWeeks(currentDate, 1);
    } else {
      currentDate = addDays(currentDate, 1);
    }
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart
        data={chartData}
        margin={isMobile ? { top: 10, right: 20, left: 0, bottom: 0 } : { top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          angle={isMobile ? -45 : 0}
          textAnchor={isMobile ? 'end' : 'middle'}
          height={isMobile ? 80 : 30}
          fontSize={isMobile ? 10 : 12}
          interval={isMobile ? Math.ceil(chartData.length / 5) : 'preserveStartEnd'}
        />
        <YAxis fontSize={isMobile ? 10 : 12} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey={dataKey} stroke="#8884d8" fillOpacity={1} fill="url(#colorUv)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default TimeLineChart;