import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Link } from 'react-router-dom'

const RegisterPage = () => {
  const { register } = useAuth()
  const [role, setRole] = useState('MEMBER')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [position, setPosition] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      setLoading(true)
      const payload =
        role === 'MEMBER'
          ? { role, name, email, password, phone, address }
          : { role, name, email, password, phone, position }
      await register(payload)
    } catch (err) {
      console.error(err)
      setError('Registration failed. Check backend implementation of /api/auth/register endpoints.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page auth-page">
      <div className="card auth-card">
        <h2>Register</h2>
        <form className="form-grid single-column" onSubmit={handleSubmit}>
          <label>
            I am registering as
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="MEMBER">Member</option>
              <option value="STAFF">Staff</option>
            </select>
          </label>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
          <label>
            Phone
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </label>
          {role === 'MEMBER' && (
            <label>
              Address
              <input value={address} onChange={(e) => setAddress(e.target.value)} />
            </label>
          )}
          {role === 'STAFF' && (
            <label>
              Position
              <input value={position} onChange={(e) => setPosition(e.target.value)} />
            </label>
          )}
          {error && <p className="error">{error}</p>}
          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </div>
          <p className="hint">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage
