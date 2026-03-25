import React from 'react'
import './SearchBar.css'

export default function SearchBar({ search, onSearchChange }) {
  return (
    <div className="controls">
      <input
        type="search"
        aria-label="Search by name or email"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}
