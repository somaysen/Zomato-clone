import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function FoodLogout() {
  const [message, setMessage] = useState('Logging out...')
  const navigate = useNavigate()

  useEffect(() => {
    const logout = async () => {
      try {
        await axios.get('http://localhost:3000/api/food-partner/logout', { withCredentials: true })
        setMessage('Logged out. Redirecting to food partner login...')
        setTimeout(() => navigate('/food-partner/login'), 1000)
      } catch (err) {
        setMessage(err.response?.data?.message || 'Logout failed. Redirecting...')
        setTimeout(() => navigate('/food-partner/login'), 1500)
      }
    }

    logout()
  }, [navigate])

  return (
    <div style={{ padding: 20 }}>{message}</div>
  )
}

export default FoodLogout