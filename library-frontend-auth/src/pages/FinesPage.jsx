// src/pages/FinesPage.jsx
import React, { useEffect, useState } from 'react'
import { FineApi } from '../api/fines'
import { LoanApi } from '../api/loans'
import DataTable from '../components/DataTable'

const emptyFine = {
  loanId: '',
  amount: '',
}

const FinesPage = () => {
  const [fines, setFines] = useState([])
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyFine)

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')
      const [fineList, loanList] = await Promise.all([
        FineApi.getAll().catch(() => []),
        LoanApi.getAll().catch(() => []),
      ])
      setFines(fineList)
      setLoans(loanList)
    } catch (err) {
      console.error(err)
      setError('Failed to load fines. Implement /api/fines and /api/loans in backend.')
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

      const payload = {
        // normalize loan id field — use the numeric value or null
        loanId: Number(form.loanId) || null,
        amount: Number(form.amount),
      }

      // client-side validation
      if (!payload.loanId) {
        setError('Please select a loan.')
        return
      }
      if (!payload.amount || isNaN(payload.amount) || payload.amount <= 0) {
        setError('Please enter a valid positive amount.')
        return
      }

      console.log('POST /api/fines payload:', payload)

      await FineApi.create(payload)
      setForm(emptyFine)
      loadData()
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data?.error || err?.response?.data || err?.message
      setError('Failed to create fine. ' + (msg || ''))
    }
  }

  const handlePay = async (fine) => {
    if (!window.confirm('Mark this fine as paid?')) return
    try {
      // normalize fine id (backend uses fineId)
      const id = fine.fineId ?? fine.fine_ID ?? fine.id
      if (!id) {
        setError('Cannot determine fine id to mark paid.')
        return
      }
      await FineApi.markPaid(id)
      loadData()
    } catch (err) {
      console.error(err)
      setError('Failed to mark fine as paid.')
    }
  }

 // inside FinesPage component, after loadData and state declarations

// helper: find loan by any id shape
const findLoanById = (id) => {
  if (!id) return null;
  return loans.find(l => l.loanId === id || l.loan_ID === id || l.id === id) || null;
}

const columns = [
  {
    key: 'fineId',
    header: 'ID',
    render: (v, row) => v ?? row.fine_ID ?? row.id,
  },
  {
    key: 'loan',
    header: 'Loan',
    render: (_v, row) => {
      // 1) prefer nested loan if backend provided it
      const nestedLoan = row.loan;
      const loanObj = nestedLoan ?? findLoanById(row.loanId ?? row.loan_ID ?? row.loan?.id);

      if (!loanObj) {
        return '- - Unknown member';
      }

      // get loan id with fallbacks
      const lid = loanObj.loanId ?? loanObj.loan_ID ?? loanObj.id ?? '-';
      // get member name (loan might include member or memberName)
      const mname = loanObj.member?.name ?? loanObj.memberName ?? 'Unknown member';

      return `${lid} - ${mname}`;
    },
  },
  { key: 'amount', header: 'Amount' },
  { key: 'paidDate', header: 'Paid Date', render: (v, row) => row.paidDate ?? row.paid_Date ?? row.paid_date ?? '' },
  {
    key: 'actions',
    header: 'Actions',
    render: (_v, row) => (
      <div className="actions">
        <button type="button" onClick={() => handlePay(row)}>Mark Paid</button>
      </div>
    ),
  },
];


  return (
    <div className="page">
      <h2>Fines (Staff only)</h2>
      <section className="card">
        <div className="card-header">
          <h3>Create Fine</h3>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Loan
            <select name="loanId" value={form.loanId} onChange={handleChange} required>
              <option value="">Select loan</option>
              {loans.map((l) => {
                // normalize loan id from backend shapes
                const id = l.loanId ?? l.loan_ID ?? l.id
                const memberName = l.member?.name ?? l.memberName ?? 'Unknown member'
                return (
                  <option key={id} value={id}>
                    {String(id) + ' - ' + memberName}
                  </option>
                )
              })}
            </select>
          </label>
          <label>
            Amount
            <input
              type="number"
              step="0.01"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </label>
          <div className="form-actions">
            <button type="submit">Create Fine</button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card-header">
          <h3>All Fines</h3>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <DataTable columns={columns} data={fines} />
      </section>
    </div>
  )
}

export default FinesPage
