// src/pages/LoansPage.jsx
import React, { useEffect, useState } from 'react'
import { LoanApi } from '../api/loans'
import { MemberApi } from '../api/members'
import { BookApi } from '../api/books'
import { StaffApi } from '../api/staff'
import DataTable from '../components/DataTable'

const emptyLoan = {
  memberId: '',
  staffId: '',
  bookIds: '',
  returnDate: '',
}

const LoansPage = () => {
  const [loans, setLoans] = useState([])
  const [members, setMembers] = useState([])
  const [books, setBooks] = useState([])
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyLoan)

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')
      const [loanList, memberList, bookList, staffList] = await Promise.all([
        LoanApi.getAll().catch(() => []),
        MemberApi.getAll().catch(() => []),
        BookApi.getAll().catch(() => []),
        StaffApi.getAll().catch(() => []),
      ])
      setLoans(loanList)
      setMembers(memberList)
      setBooks(bookList)
      setStaff(staffList)
    } catch (err) {
      console.error(err)
      setError('Failed to load loans. Implement /api/loans, /api/members, /api/books, /api/staff in backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      // build bookIds array from comma-separated input (defensive)
      const bookIdsArray = (form.bookIds || '')
        .toString()
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean)
        .map(Number)

      const payload = {
        memberId: Number(form.memberId) || null,
        staffId: Number(form.staffId) || null,
        bookIds: bookIdsArray,
        returnDate: form.returnDate || null,
      }

      // debug: always log outgoing payload to console (inspect Network too)
      console.log('POST /api/loans payload:', payload)

      if (!payload.memberId) {
        setError('Please select a member.')
        return
      }
      if (!payload.staffId) {
        setError('Please select a staff member.')
        return
      }
      if (!payload.bookIds.length) {
        setError('Please enter at least one book ID.')
        return
      }
      if (!payload.returnDate) {
        setError('Please select a return date.')
        return
      }

      await LoanApi.create(payload)
      setForm(emptyLoan)
      loadData()
    } catch (err) {
      console.error(err)
      // try to show server error message if available
      const msg = err?.response?.data?.error || err?.response?.data || err?.message
      setError('Failed to create loan. ' + (msg || ''))
    }
  }

  const handleReturn = async (loan) => {
    if (!window.confirm('Mark this loan as returned?')) return
    try {
      // backend uses loanId (fallbacks included)
      const id = loan.loanId ?? loan.loan_ID ?? loan.id
      await LoanApi.markReturned(id)
      loadData()
    } catch (err) {
      console.error(err)
      setError('Failed to mark loan as returned.')
    }
  }

  const columns = [
    {
      key: 'loanId',
      header: 'ID',
      render: (v, row) => v ?? row.loan_ID ?? row.id,
    },
    {
      key: 'loanDate',
      header: 'Loan Date',
      render: (v, row) => v ?? row.loan_Date ?? row.loanDate ?? '',
    },
    {
      key: 'returnDate',
      header: 'Return Date',
      render: (v, row) => v ?? row.return_Date ?? row.returnDate ?? '',
    },
    {
      key: 'member',
      header: 'Member',
      render: (_v, row) => row.member?.name ?? row.memberName ?? '-',
    },
    {
      key: 'staff',
      header: 'Staff',
      render: (_v, row) => row.staff?.name ?? row.staffName ?? '-',
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_v, row) => (
        <div className="actions">
          <button type="button" onClick={() => handleReturn(row)}>Mark Returned</button>
        </div>
      ),
    },
  ]

  return (
    <div className="page">
      <h2>Loans (Staff only)</h2>
      <section className="card">
        <div className="card-header">
          <h3>Issue Book</h3>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Member
            <select name="memberId" value={form.memberId} onChange={handleChange} required>
              <option value="">Select member</option>
              {members.map((m) => {
                // use the actual backend id fields: member.memberID (fallbacks included)
                const id = m.memberID ?? m.member_ID ?? m.memberId ?? m.id
                return (
                  <option key={id} value={id}>
                    {String(id) + ' - ' + (m.name ?? '')}
                  </option>
                )
              })}
            </select>
          </label>
          <label>
            Staff
            <select name="staffId" value={form.staffId} onChange={handleChange} required>
              <option value="">Select staff</option>
              {staff.map((s) => {
                // staffId is the field in backend
                const id = s.staffId ?? s.staff_ID ?? s.id
                return (
                  <option key={id} value={id}>
                    {String(id) + ' - ' + (s.name ?? '')}
                  </option>
                )
              })}
            </select>
          </label>
          <label>
            Book IDs (comma separated)
            <input
              name="bookIds"
              value={form.bookIds}
              onChange={handleChange}
              placeholder="e.g. 1,2,3"
              required
            />
          </label>
          <label>
            Return Date
            <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange} required />
          </label>
          <div className="form-actions">
            <button type="submit">Create Loan</button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card-header">
          <h3>All Loans</h3>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <DataTable columns={columns} data={loans} />
      </section>
    </div>
  )
}

export default LoansPage
