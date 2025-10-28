import React from 'react'
import Navbar from '../../components/Navbar'

const container = { padding: 20 }
const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginTop: 18 }
const card = { border: '1px solid #eee', borderRadius: 8, padding: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }
const imgStyle = { width: '100%', height: 130, objectFit: 'cover', borderRadius: 6 }

function FoodHome() {
  const sampleFood = [
    { id: 1, name: 'Margherita Pizza', price: '₹249', img: 'https://via.placeholder.com/400x300?text=Pizza' },
    { id: 2, name: 'Paneer Butter Masala', price: '₹199', img: 'https://via.placeholder.com/400x300?text=Paneer' },
    { id: 3, name: 'Veg Biryani', price: '₹169', img: 'https://via.placeholder.com/400x300?text=Biryani' },
    { id: 4, name: 'Gujarati Thali', price: '₹299', img: 'https://via.placeholder.com/400x300?text=Thali' }
  ]

  return (
    <div>
      <Navbar />
      <div style={container}>
        <h2>Welcome, Food Partner</h2>
        <p>Manage your menu and orders from here.</p>

        <div style={grid}>
          {sampleFood.map(f => (
            <div key={f.id} style={card}>
              <img src={f.img} alt={f.name} style={imgStyle} />
              <h3 style={{ margin: '8px 0 4px' }}>{f.name}</h3>
              <div style={{ color: '#666' }}>{f.price}</div>
              <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                <button style={{ padding: '6px 10px' }}>Edit</button>
                <button style={{ padding: '6px 10px' }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FoodHome