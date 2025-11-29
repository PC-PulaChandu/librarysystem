// src/pages/MembersPage.jsx
import React, { useEffect, useState } from 'react'
import { MemberApi } from '../api/members'
import DataTable from '../components/DataTable'

const emptyMember = {
  name: '',
  email: '',
  phone: '',
  address: '',
  password: '',
}

const MembersPage = () => {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(emptyMember)
  const [editingId, setEditingId] = useState(null)

  const loadMembers = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await MemberApi.getAll()
      setMembers(data)
    } catch (err) {
      console.error(err)
      setError('Failed to load members. Implement /api/members in backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMembers()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      // Build payload and only include password if provided (so editing won't clear it)
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
      }
      if (form.password && form.password.trim() !== '') {
        payload.password = form.password
      }

      if (editingId) {
        await MemberApi.update(editingId, payload)
      } else {
        // require password on create
        if (!payload.password) {
          setError('Password is required for new member.')
          return
        }
        await MemberApi.create(payload)
      }
      setForm(emptyMember)
      setEditingId(null)
      loadMembers()
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data?.error || err?.response?.data || err?.message
      setError('Failed to save member. ' + (msg || ''))
    }
  }

  const handleEdit = (member) => {
    const id = member.memberID ?? member.member_ID ?? member.memberId ?? member.id
    setEditingId(id)
    setForm({
      name: member.name ?? '',
      email: member.email ?? '',
      phone: member.phone ?? '',
      address: member.address ?? '',
      password: '', // never pre-fill password
    })
  }

  const handleDelete = async (member) => {
    if (!window.confirm('Delete this member?')) return
    try {
      const id = member.memberID ?? member.member_ID ?? member.memberId ?? member.id
      await MemberApi.remove(id)
      loadMembers()
    } catch (err) {
      console.error(err)
      setError('Failed to delete member.')
    }
  }

  const filtered = members.filter((m) => {
    const term = search.toLowerCase()
    return (
      m.name?.toLowerCase().includes(term) ||
      m.email?.toLowerCase().includes(term) ||
      String(m.memberID ?? m.member_ID ?? m.memberId ?? m.id).includes(term)
    )
  })

  const columns = [
    {
      key: 'member_id',
      header: 'ID',
      render: (v, row) => v ?? row.memberID ?? row.member_ID ?? row.memberId ?? row.id,
    },
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone' },
    { key: 'address', header: 'Address' },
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
      <h2>Members (Staff only)</h2>
      <section className="card">
        <div className="card-header">
          <h3>{editingId ? 'Edit Member' : 'Add Member'}</h3>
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
            Address
            <input name="address" value={form.address} onChange={handleChange} />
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
                  setForm(emptyMember)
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
          <h3>All Members</h3>
          <input
            placeholder="Search by name, email or id"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <DataTable columns={columns} data={filtered} />
      </section>
    </div>
  )
}

export default MembersPage
