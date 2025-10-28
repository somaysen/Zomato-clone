import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function UserLogout() {
  const [message, setMessage] = useState('Logging out...')
  const navigate = useNavigate()

  useEffect(() => {
    const logout = async () => {
      try {
        // call backend to clear cookie/session
        await axios.get('http://localhost:3000/api/user/logout', { withCredentials: true })
        setMessage('Logged out. Redirecting to login...')
        setTimeout(() => navigate('/user/login'), 1000)
      } catch (err) {
        setMessage(err.response?.data?.message || 'Logout failed. Redirecting to login...')
        setTimeout(() => navigate('/user/login'), 1500)
      }
    }

    logout()
  }, [navigate])

  return (
    <div style={{ padding: 20 }}>{message}</div>
  )
}

export default UserLogout