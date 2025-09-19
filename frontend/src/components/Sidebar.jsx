import { useEffect } from 'react';
import {
    RiDashboardLine,
    RiRestaurantLine,
    RiBowlLine,
    RiTruckLine,
    RiShoppingCartLine,
    RiTeamLine,
    RiUserSettingsLine,
    RiLogoutBoxLine,
} from 'react-icons/ri';
import { NavLink } from 'react-router';

const Sidebar = ( { role = 'admin' } ) => {

    const adminItems = [
        { name: 'Dashboard', path: '/admin-dashboard', icon: <RiDashboardLine /> },
        { name: 'Food Categories', path: '/admin-dashboard/food-categories', icon: <RiRestaurantLine /> },
        { name: 'Menu Items', path: '/admin-dashboard/menu-items', icon: <RiBowlLine /> },
        { name: 'Ingredient Suppliers', path: '/admin-dashboard/ingredient-suppliers', icon: <RiTruckLine /> },
        { name: 'Customer Orders', path: '/admin-dashboard/customer-orders', icon: <RiShoppingCartLine /> },
        { name: 'Users', path: '/admin-dashboard/users', icon: <RiTeamLine /> },
        { name: 'Profile', path: '/admin-dashboard/profile', icon: <RiUserSettingsLine /> },
        { name: 'Logout', path: '/admin-dashboard/logout', icon: <RiLogoutBoxLine /> },
    ];

    const customerItems = [
        { name: 'Food Items', path: '/customer-dashboard/food-items', icon: <RiRestaurantLine /> },
        { name: 'Orders', path: '/customer-dashboard/customer-orders', icon: <RiShoppingCartLine /> },
        { name: 'Profile', path: '/customer-dashboard/profile', icon: <RiUserSettingsLine /> },
        { name: 'Logout', path: '/customer-dashboard/logout', icon: <RiLogoutBoxLine /> },
    ];

    const menuItems = role === 'admin' ? adminItems : customerItems;

    const user = JSON.parse(localStorage.getItem("pos-user"));

    return (
        <div className="w-64 h-screen bg-white shadow-lg border-r border-gray-200">
            <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-orange-600">Restaurant Hub</h1>
            </div>
            <nav className="mt-6 space-y-2 px-4">
                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center p-3 text-gray-700 rounded-lg transition duration-200 ${isActive ? 'bg-orange-100 text-orange-700 font-semibold' : 'hover:bg-orange-50 hover:text-orange-700'
                            }`
                        }
                        end={item.path === '/admin-dashboard' ? true : false}
                    >
                        <span className="mr-4 text-xl">{item.icon}</span>
                        <span className="text-lg font-semibold">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="absolute bottom-0 w-64 p-6 border-t border-gray-200">
                <div className="flex items-center">
                    <img
                        src="https://experianta.com/wp-content/uploads/avatars/23/6094430656f31-bpfull.jpg"
                        alt="User"
                        className="w-10 h-10 rounded-full mr-3"
                    />
                    <div>
                        <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                        <p className="text-xs font-semibold text-gray-500">{user?.email}</p>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Sidebar;