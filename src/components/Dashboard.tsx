import React from 'react';
import Sidebar from './Sidebar';
import FailureChart from './Charts/FailureChart';
import StatisticsChart from './Charts/StatisticsChart';

const Dashboard: React.FC = () => {
    return (
        <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6 bg-gray-100">
                <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Technical Failures</h2>
                        <FailureChart />
                    </div>
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">Statistics Overview</h2>
                        <StatisticsChart />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;