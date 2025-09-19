import React, { useEffect, useState } from 'react'
import { Row, Col, Input, Button, Empty, Spin, message } from 'antd'
import UserCard from './components/UserCard'
import EditUserModal from './components/EditUserModal'
import './styles/App.css'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingUser, setEditingUser] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true)
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) throw new Error('Network error')
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
        message.error('Failed to fetch users: ' + err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const handleEdit = (user) => {
    setEditingUser(user)
    setIsModalOpen(true)
  }

  const handleSave = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    )
    message.success('User updated')
  }

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
    message.success('User deleted')
  }

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.username.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="app-container">
      <h2 className="app-title">
        User Profiles (Assignment 2) - Ant Design Responsive
      </h2>

      <div className="search-bar">
        <Input
          placeholder="Search by name or username"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button onClick={() => setQuery('')}>Clear</Button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : filtered.length === 0 ? (
        <Empty description="No users found" />
      ) : (
        <Row gutter={[16, 16]}>
          {filtered.map((user) => (
            <Col key={user.id} xs={24} sm={12} md={12} lg={8} xl={6}>
              <UserCard
                user={user}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </Col>
          ))}
        </Row>
      )}

      <EditUserModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={editingUser}
        onSave={handleSave}
      />
    </div>
  )
}
