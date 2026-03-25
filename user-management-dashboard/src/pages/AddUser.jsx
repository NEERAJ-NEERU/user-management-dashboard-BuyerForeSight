import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddUser.css'

export default function AddUser({ onAddUser }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    const newUser = {
      id: Date.now(), // mock ID
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: { name: form.company },
      username: form.name.toLowerCase().replace(' ', ''),
      website: '',
      address: { street: '', suite: '', city: '', zipcode: '' },
    }
    onAddUser(newUser)
    navigate('/')
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Add New User</h1>
        <p>Enter details for the new user profile.</p>
      </header>

      <form onSubmit={handleSubmit} className="add-user-form">
        <label>
          Name *
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email *
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>
        <label>
          Company
          <input name="company" value={form.company} onChange={handleChange} />
        </label>
        <button type="submit" className="submit-button">Add User</button>
        <button type="button" onClick={() => navigate('/')} className="cancel-button">Cancel</button>
      </form>
    </main>
  )
}
