import React, { useEffect, useState } from 'react'
import { MemberApi } from '../api/members'
import { BookApi } from '../api/books'
import { LoanApi } from '../api/loans'
import { ReservationApi } from '../api/reservations'
import { FineApi } from '../api/fines'
import { useAuth } from '../contexts/AuthContext'

const DashboardPage = () => {
  const { user } = useAuth()
  const [staffStats, setStaffStats] = useState({
    members: 0,
    books: 0,
    activeLoans: 0,
    activeReservations: 0,
    overdueLoans: 0,
  })
  const [memberStats, setMemberStats] = useState({
    myLoans: 0,
    myReservations: 0,
    myFines: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError('')
        if (user.role === 'STAFF') {
          const [members, books, loans, reservations, overdue] = await Promise.all([
            MemberApi.getAll().catch(() => []),
            BookApi.getAll().catch(() => []),
            LoanApi.getAll().catch(() => []),
            ReservationApi.getAll().catch(() => []),
            LoanApi.getOverdue().catch(() => []),
          ])
          setStaffStats({
            members: members.length,
            books: books.length,
            activeLoans: loans.length,
            activeReservations: reservations.length,
            overdueLoans: overdue.length,
          })
        } else if (user.role === 'MEMBER') {
          const [loans, reservations, fines] = await Promise.all([
            MemberApi.getLoans(user.id).catch(() => []),
            MemberApi.getReservations(user.id).catch(() => []),
            MemberApi.getFines(user.id).catch(() => []),
          ])
          setMemberStats({
            myLoans: loans.length,
            myReservations: reservations.length,
            myFines: fines.length,
          })
        }
      } catch (err) {
        console.error(err)
        setError('Failed to load dashboard stats. Check backend endpoints.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user])

  return (
    <div className="page">
      <h2>Dashboard</h2>
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {user.role === 'STAFF' && (
        <>
          <p className="hint">Staff dashboard – overall library statistics.</p>
          <div className="grid">
            <div className="card">
              <h3>Total Members</h3>
              <p className="stat">{staffStats.members}</p>
            </div>
            <div className="card">
              <h3>Total Books</h3>
              <p className="stat">{staffStats.books}</p>
            </div>
            <div className="card">
              <h3>Active Loans</h3>
              <p className="stat">{staffStats.activeLoans}</p>
            </div>
            <div className="card">
              <h3>Active Reservations</h3>
              <p className="stat">{staffStats.activeReservations}</p>
            </div>
            <div className="card">
              <h3>Overdue Loans</h3>
              <p className="stat">{staffStats.overdueLoans}</p>
            </div>
          </div>
        </>
      )}

      {user.role === 'MEMBER' && (
        <>
          <p className="hint">Member dashboard – your personal activity.</p>
          <div className="grid">
            <div className="card">
              <h3>My Loans</h3>
              <p className="stat">{memberStats.myLoans}</p>
            </div>
            <div className="card">
              <h3>My Reservations</h3>
              <p className="stat">{memberStats.myReservations}</p>
            </div>
            <div className="card">
              <h3>My Fines</h3>
              <p className="stat">{memberStats.myFines}</p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default DashboardPage
