import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Root from './components/Root.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoutes from './utils/ProtectedRoutes.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Categories from './components/Categories.jsx'
import Supplier from './components/Supplier.jsx'
import Logout from './components/Logout.jsx'
import MenuItems from './components/Items.jsx'
import Signup from './pages/SignUp.jsx'
import Users from './components/Users.jsx'
import CustomerItems from './components/CutomerItems.jsx'
import Cart from './components/CustomerOrder.jsx'
import AdminOrders from './components/AdminOrders.jsx'

export const serverURL = import.meta.env.VITE_SERVER_URL

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin-dashboard"
          element={
            <ProtectedRoutes requireRole={['admin']}>
              <Dashboard />
            </ProtectedRoutes>
          }
        >
          <Route index element={<h1>Admin Dashboard</h1>} />
          <Route path="food-categories" element={<Categories />} />
          <Route path="menu-items" element={<MenuItems />} />
          <Route path="ingredient-suppliers" element={<Supplier />} />
          <Route path="customer-orders" element={<AdminOrders />} />
          <Route path="users" element={<Users />} />
          <Route path="profile" element={<h1>Profile</h1>} />
          <Route path="logout" element={<Logout />} />
        </Route>

        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoutes requireRole={['customer']}>
              <Dashboard />
            </ProtectedRoutes>
          }
        >
          <Route index element={<h1>Customer Dashboard</h1>} />
          <Route path="food-items" element={<CustomerItems />} />
          <Route path="customer-orders" element={<Cart />} />
          <Route path="profile" element={<h1>Profile</h1>} />
          <Route path="logout" element={<Logout />} />
        </Route>
      </Routes>

    </Router>
    
  )
}

export default App