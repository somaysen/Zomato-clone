import React from 'react'
import { Link } from 'react-router-dom'
import UserNavbar from '../../components/UserNavbar'

const container = { padding: 20 }
const hero = { padding: 24, borderRadius: 8, background: '#fff8f8', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }
const cta = { marginTop: 12, padding: '8px 14px', background: '#ff6f00', color: 'white', border: 'none', borderRadius: 6, textDecoration: 'none' }

function Home() {
  return (
    <div>
      <UserNavbar />
      <div style={container}>
        <div style={hero}>
          <h1>Welcome to Zomato</h1>
          <p>Discover great food from nearby restaurants and food partners.</p>
        </div>
      </div>
    </div>
  )
}

export default Home