// src/pages/StaffPage.jsx
import React, { useEffect, useState } from 'react'
import { StaffApi } from '../api/staff'
import DataTable from '../components/DataTable'

const emptyStaff = {
  name: '',
  email: '',
  phone: '',
  position: '',
  password: '',
}

const StaffPage = () => {
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyStaff)
  const [editingId, setEditingId] = useState(null)

  const loadStaff = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await StaffApi.getAll()
      setStaff(data)
    } catch (err) {
      console.error(err)
      setError('Failed to load staff. Implement /api/staff in backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStaff()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError('')

      // build payload; only include password if provided (so updates don't clear it)
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        position: form.position,
      }
      if (form.password && form.password.trim() !== '') {
        payload.password = form.password
      }

      if (editingId) {
        await StaffApi.update(editingId, payload)
      } else {
        // require password on create
        if (!payload.password) {
          setError('Password is required for new staff.')
          return
        }
        await StaffApi.create(payload)
      }

      setForm(emptyStaff)
      setEditingId(null)
      loadStaff()
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data?.error || err?.response?.data || err?.message
      setError('Failed to save staff. ' + (msg || ''))
    }
  }

  const handleEdit = (s) => {
    const id = s.staffId ?? s.staff_ID ?? s.id
    setEditingId(id)
    setForm({
      name: s.name ?? '',
      email: s.email ?? '',
      phone: s.phone ?? '',
      position: s.position ?? '',
      password: '', // never pre-fill password
    })
  }

  const handleDelete = async (s) => {
    if (!window.confirm('Delete this staff member?')) return
    try {
      const id = s.staffId ?? s.staff_ID ?? s.id
      await StaffApi.remove(id)
      loadStaff()
    } catch (err) {
      console.error(err)
      setError('Failed to delete staff.')
    }
  }

  const columns = [
    {
      key: 'staffId',
      header: 'ID',
      render: (v, row) => v ?? row.staffId ?? row.staff_ID ?? row.id,
    },
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'position', header: 'Position' },
    {
      key: 'actions',
      header: 'Actions',
      render: (_v, row) => (
        <div className="actions">
          <button type="button" onClick={() => handleEdit(row)}>Edit</button>
          <button type="button" className="danger" onClick={() => handleDelete(row)}>Delete</button>
        </div>
      ),
    },
  ]

  return (
    <div className="page">
      <h2>Staff (Staff only)</h2>
      <section className="card">
        <div className="card-header">
          <h3>{editingId ? 'Edit Staff' : 'Add Staff'}</h3>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} required />
          </label>
          <label>
            Position
            <input name="position" value={form.position} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required={!editingId}
              placeholder={editingId ? 'Leave blank to keep existing password' : ''}
            />
          </label>
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update' : 'Create'}</button>
            {editingId && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyStaff)
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card-header">
          <h3>All Staff</h3>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <DataTable columns={columns} data={staff} />
      </section>
    </div>
  )
}

export default StaffPage
