import React from 'react';
import FailureChart from '../components/Charts/FailureChart';
import StatisticsChart from '../components/Charts/StatisticsChart';

const Analytics: React.FC = () => {
    const failureData = [
        { date: '2023-01-01', failures: 5 },
        { date: '2023-01-02', failures: 3 },
        { date: '2023-01-03', failures: 8 },
        // Add more data as needed
    ];

    const statisticsData = [
        { label: 'Total Failures', value: 50 },
        { label: 'Resolved', value: 30 },
        { label: 'Pending', value: 20 },
        // Add more statistics as needed
    ];

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Analytics</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-2">Technical Failures</h2>
                    <FailureChart data={failureData} />
                </div>
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-2">Statistics Overview</h2>
                    <StatisticsChart data={statisticsData} />
                </div>
            </div>
        </div>
    );
};

export default Analytics;