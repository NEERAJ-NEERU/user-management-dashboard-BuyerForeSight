import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import UserTable from '../components/UserTable'
import './Dashboard.css'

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

export default function Dashboard() {
  const { data: users, loading, error } = useFetch(API_BASE)
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const navigate = useNavigate()

  const normalizedSearch = search.trim().toLowerCase()

  const filtered = (users || []).filter((user) => {
    const name = user.name.toLowerCase()
    const email = user.email.toLowerCase()
    return name.includes(normalizedSearch) || email.includes(normalizedSearch)
  })

  const sorted = filtered.slice().sort((a, b) => {
    const aValue = sortKey === 'company' ? a.company?.name || '' : a.name || ''
    const bValue = sortKey === 'company' ? b.company?.name || '' : b.name || ''
    const compare = aValue.localeCompare(bValue, undefined, {
      sensitivity: 'base',
      numeric: true,
    })
    return sortOrder === 'asc' ? compare : -compare
  })

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder((o) => (o === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortOrder('asc')
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>User Directory</h1>
        <p>Client-side search, sorting, and user detail page.</p>
        <button className="profile-link" onClick={() => navigate('/profile')}>
          Manager Profile
        </button>
      </header>

      <SearchBar search={search} onSearchChange={setSearch} />

      {loading && <p>Loading users...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <UserTable
          users={sorted}
          sortKey={sortKey}
          sortOrder={sortOrder}
          onSort={handleSort}
          onRowClick={(id) => navigate(`/users/${id}`)}
        />
      )}
    </main>
  )
}
