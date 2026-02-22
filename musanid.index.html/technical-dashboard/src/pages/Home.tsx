import React from 'react';
import FailureChart from '../components/Charts/FailureChart';
import StatisticsChart from '../components/Charts/StatisticsChart';

const Home: React.FC = () => {
    const failureData = [/* Sample data for failure statistics */];
    const statisticsData = [/* Sample data for general statistics */];

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-2">Technical Failures</h2>
                    <FailureChart data={failureData} />
                </div>
                <div className="bg-white shadow-md rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-2">Statistics</h2>
                    <StatisticsChart data={statisticsData} />
                </div>
            </div>
        </div>
    );
};

export default Home;