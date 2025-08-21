import { useLocation } from 'react-router';
import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router';

const Dashboard = () => {
    const location = useLocation();
    const role = location.pathname.startsWith('/admin-dashboard') ? 'admin' : 'customer';
    return (
        <div className="flex h-screen">
            <Sidebar role={role} />
            <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;