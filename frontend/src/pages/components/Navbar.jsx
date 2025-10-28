import React from 'react'
import { Link } from 'react-router-dom'

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 20px',
  background: '#ff6f00',
  color: 'white'
}

const brandStyle = { fontWeight: 700, fontSize: 18 }
const linksStyle = { display: 'flex', gap: 12, alignItems: 'center' }
const linkBtn = {
  color: 'white',
  textDecoration: 'none',
  padding: '6px 10px',
  borderRadius: 6,
  background: 'rgba(255,255,255,0.08)'
}

function Navbar() {
  return (
    <nav style={navStyle}>
      <div style={brandStyle}>FoodPartner • Zomato</div>
      <div style={linksStyle}>
        <Link to="/profile" style={linkBtn}>Profile</Link>
        <Link to="/food-partner/logout" style={linkBtn}>Logout</Link>
      </div>
    </nav>
  )
}

export default Navbar
