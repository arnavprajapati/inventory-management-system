import React from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/authContext.jsx'

const Logout = () => {
    const navigate = useNavigate()
    const { logout } = useAuth() 
    logout()
    navigate('/login', { replace: true })
}

export default Logout
