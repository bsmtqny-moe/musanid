import React from 'react';
import { Line } from 'react-chartjs-2';

interface FailureChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
      borderColor: string;
      borderWidth: number;
    }[];
  };
}

const FailureChart: React.FC<FailureChartProps> = ({ data }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">Technical Failure Statistics</h2>
      <Line data={data} />
    </div>
  );
};

export default FailureChart;