import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import './UserDetail.css'

const API_BASE = 'https://jsonplaceholder.typicode.com/users'

function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let aborted = false
    setLoading(true)
    setError(null)

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((json) => {
        if (!aborted) {
          setData(json)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!aborted) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => {
      aborted = true
    }
  }, [url])

  return { data, loading, error }
}

export default function UserDetail() {
  const { userId } = useParams()
  const { data: user, loading, error } = useFetch(`${API_BASE}/${userId}`)
  const navigate = useNavigate()

  return (
    <main className="page">
      <header className="page-header">
        <h1>User Profile</h1>
        <p>{user ? `${user.name} (${user.username})` : 'User detail view'}</p>
      </header>

      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {loading && <p>Loading user profile...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && user && (
        <section className="detail-card">
          <div className="detail-grid">
            <div>
              <h2>Contact Info</h2>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone}
              </p>
              <p>
                <strong>Website:</strong>{' '}
                <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
                  {user.website}
                </a>
              </p>
            </div>
            <div>
              <h2>Address</h2>
              <p>
                {user.address?.street}, {user.address?.suite}
              </p>
              <p>
                {user.address?.city}, {user.address?.zipcode}
              </p>
            </div>
          </div>

          <div className="company-info">
            <h2>Company</h2>
            <p>
              <strong>{user.company?.name}</strong>
            </p>
            <p>{user.company?.catchPhrase}</p>
            <p>{user.company?.bs}</p>
          </div>
        </section>
      )}

      {!loading && !error && !user && <p>User not found.</p>}

      <p className="home-link">
        <Link to="/">Return to directory</Link>
      </p>
    </main>
  )
}
