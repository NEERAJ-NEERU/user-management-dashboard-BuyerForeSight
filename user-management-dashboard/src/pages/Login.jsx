import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.includes('@') || password.length < 4) {
      setError('Enter valid email and password (min 4 chars).')
      return
    }
    setError(null)
    // fake manager login behavior
    navigate('/')
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Manager Login</h1>
        <p>Sign in to manage the dashboard.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={4}
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p>
          Need an account? <Link to="/signup">Sign up</Link>
        </p>
      </section>
    </main>
  )
}
