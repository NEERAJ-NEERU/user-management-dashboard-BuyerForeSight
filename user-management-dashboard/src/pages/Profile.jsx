import React from 'react'
import { Link } from 'react-router-dom'
import './Profile.css'

export default function Profile() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>Manager Profile</h1>
        <p>View and manage your account details.</p>
      </header>

      <section className="profile-card">
        <div>
          <h2>Jane Doe</h2>
          <p><strong>Role:</strong> Manager</p>
          <p><strong>Email:</strong> manager@example.com</p>
          <p><strong>Company:</strong> BuyerForeSight</p>
        </div>
        <div className="profile-actions">
          <Link to="/" className="button">Go to Dashboard</Link>
          <Link to="/login" className="button secondary">Logout</Link>
        </div>
      </section>
    </main>
  )
}
