import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router';

const Dashboard = () => {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;
