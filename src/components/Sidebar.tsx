import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
    return (
        <div className="bg-gray-800 text-white w-64 h-full">
            <div className="p-4 text-lg font-bold">Dashboard</div>
            <nav className="mt-4">
                <ul>
                    <li className="hover:bg-gray-700">
                        <Link to="/" className="block p-4">Home</Link>
                    </li>
                    <li className="hover:bg-gray-700">
                        <Link to="/analytics" className="block p-4">Analytics</Link>
                    </li>
                    {/* Add more links as needed */}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;