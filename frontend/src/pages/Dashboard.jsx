import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router'

const Dashboard = () => {
    return (
        <div className='flex'>
            <Sidebar />
            <Outlet />
        </div>
    )
}
export default Dashboard