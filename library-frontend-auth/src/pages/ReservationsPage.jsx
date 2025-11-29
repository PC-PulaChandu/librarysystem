import React, { useEffect, useState } from 'react'
import { ReservationApi } from '../api/reservations'
import { MemberApi } from '../api/members'
import { BookApi } from '../api/books'
import DataTable from '../components/DataTable'

const emptyReservation = {
  memberId: '',
  bookId: '',
}

const ReservationsPage = () => {
  const [reservations, setReservations] = useState([])
  const [members, setMembers] = useState([])
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState(emptyReservation)

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')
      const [resList, memberList, bookList] = await Promise.all([
        ReservationApi.getAll().catch(() => []),
        MemberApi.getAll().catch(() => []),
        BookApi.getAll().catch(() => []),
      ])
      setReservations(resList)
      setMembers(memberList)
      setBooks(bookList)
    } catch (err) {
      console.error(err)
      setError('Failed to load reservations. Implement /api/reservations in backend.')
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
        memberId: Number(form.memberId),
        bookId: Number(form.bookId),
      }
      await ReservationApi.create(payload)
      setForm(emptyReservation)
      loadData()
    } catch (err) {
      console.error(err)
      setError('Failed to create reservation.')
    }
  }

  const handleCancel = async (reservation) => {
  if (!window.confirm('Cancel this reservation?')) return;
  try {
    const id = reservation.reservationId ?? reservation.id;
    await ReservationApi.cancel(id);   // POST /api/reservations/{id}/cancel
    loadData();
  } catch (err) {
    console.error(err);
    setError('Failed to cancel reservation.');
  }
};

const handleFulfill = async (reservation) => {
  if (!window.confirm('Fulfill this reservation?')) return;
  try {
    const id = reservation.reservationId ?? reservation.id;
    await ReservationApi.fulfill(id);  // POST /api/reservations/{id}/fulfill
    loadData();
  } catch (err) {
    console.error(err);
    setError('Failed to fulfill reservation.');
  }
};


  const columns = [
  {
    key: 'reservationId',
    header: 'ID',
    // DataTable will use row['reservationId'] directly, so no render needed
  },
  {
    key: 'reservationDate',
    header: 'Reservation Date',
    render: (v) => {
      if (!v) return '';
      const str = String(v);
      // handle "2025-11-26" or "2025-11-26T21:20:15"
      return str.includes('T') ? str.split('T')[0] : str;
    },
  },
  {
    key: 'status',
    header: 'Status',
  },
  {
    key: 'member',
    header: 'Member',
    render: (_v, row) => row.member?.name ?? '',
  },
  {
    key: 'book',
    header: 'Book',
    render: (_v, row) => row.book?.title ?? '',
  },
  {
    key: 'actions',
    header: 'Actions',
    render: (_v, row) => (
      <div className="actions">
        <button type="button" onClick={() => handleCancel(row)}>
          Cancel
        </button>
        <button type="button" onClick={() => handleFulfill(row)}>
          Fulfill
        </button>
      </div>
    ),
  },
];


  return (
    <div className="page">
      <h2>Reservations (Staff only)</h2>
      <section className="card">
        <div className="card-header">
          <h3>Create Reservation</h3>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
  Member
  <select name="memberId" value={form.memberId} onChange={handleChange} required>
    <option value="">Select member</option>
    {members.map((m) => {
      const id = m.memberID ?? m.member_ID ?? m.memberId ?? m.id
      return (
        <option key={id} value={id}>
          {id + ' - ' + m.name}
        </option>
      )
    })}
  </select>
</label>

          <label>
  Book
  <select name="bookId" value={form.bookId} onChange={handleChange} required>
    <option value="">Select book</option>
    {books.map((b) => {
      const id = b.bookId ?? b.book_ID ?? b.bookID ?? b.id
      return (
        <option key={id} value={id}>
          {id + ' - ' + b.title}
        </option>
      )
    })}
  </select>
</label>

          <div className="form-actions">
            <button type="submit">Create Reservation</button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card-header">
          <h3>All Reservations</h3>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <DataTable columns={columns} data={reservations} />
      </section>
    </div>
  )
}

export default ReservationsPage
