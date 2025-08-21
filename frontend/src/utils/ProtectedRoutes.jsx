import { useEffect } from 'react';
import { useAuth } from '../context/authContext.jsx';
import { useNavigate } from 'react-router';
import Unauthorized from '../pages/Unauthorized.jsx';

const ProtectedRoutes = ({ children, requireRole }) => {
    const { user, logout } = useAuth(); // logout bhi use karenge
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            logout();
            navigate('/login');
            return;
        }

        if (!requireRole.includes(user.role)) {
            navigate('/unauthorized');
            return;
        }
    }, [user, navigate, requireRole, logout]);

    if (!user) return null;
    if (!requireRole.includes(user.role)) return null;

    return children;
};

export default ProtectedRoutes;