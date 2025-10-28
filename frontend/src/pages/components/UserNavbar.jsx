import React from 'react'
import { Link } from 'react-router-dom'

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 20px',
  background: '#d32f2f',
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

function UserNavbar() {
  return (
    <nav style={navStyle}>
      <div style={brandStyle}>Zomato</div>
      <div style={linksStyle}>
        <Link to="/food" style={linkBtn}>Become Saller</Link>
        <Link to="/profile" style={linkBtn}>Profile</Link>
        <Link to="/user/login" style={linkBtn}>login</Link>
      </div>
    </nav>
  )
}

export default UserNavbar
