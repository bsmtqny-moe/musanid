import React from 'react';
import { Bar } from 'react-chartjs-2';

interface StatisticsChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
    }[];
  };
}

const StatisticsChart: React.FC<StatisticsChartProps> = ({ data }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4">Statistics Overview</h2>
      <Bar data={data} options={{ responsive: true }} />
    </div>
  );
};

export default StatisticsChart;