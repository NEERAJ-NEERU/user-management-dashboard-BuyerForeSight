import React from 'react'
import './UserTable.css'

export default function UserTable({ users, sortKey, sortOrder, onSort, onRowClick }) {
  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th className="sortable" onClick={() => onSort('name')}>
              Name {sortKey === 'name' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th className="sortable" onClick={() => onSort('company')}>
              Company {sortKey === 'company' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
            </th>
          </tr>
        </thead>
        <tbody>
          {users.length ? (
            users.map((user) => (
              <tr key={user.id} className="clickable" onClick={() => onRowClick(user.id)}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company?.name ?? '-'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="empty-state">
                No users match the search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
