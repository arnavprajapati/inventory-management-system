import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Root from './components/Root.jsx'
import Login from './pages/Login.jsx'
import ProtectedRoutes from './utils/ProtectedRoutes.jsx'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/admin/dashboard" element={<ProtectedRoutes requireRole={['admin']}>
          <h1>Admin Dashboard</h1>
        </ProtectedRoutes>} />
        <Route path="/employee/dashboard" element={<h1>Employee Dashboard</h1>} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>  
)}

export default App