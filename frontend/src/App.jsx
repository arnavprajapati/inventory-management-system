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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/login" element={<Login />} />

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
          <Route path="customer-orders" element={<h1>Customer Orders</h1>} />
          <Route path="staff" element={<h1>Staff</h1>} />
          <Route path="profile" element={<h1>Profile</h1>} />
          <Route path="logout" element={<Logout />} />
        </Route>

        <Route path="/staff/dashboard" element={<h1>Staff Dashboard</h1>} />
      </Routes>
    </Router>
  )
}

export default App