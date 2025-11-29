import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <header className="navbar">
      <div className="navbar-brand">Central Library</div>
      <nav className="navbar-links">
        {user && (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
              Dashboard
            </NavLink>
            {user.role === 'STAFF' && (
              <>
                <NavLink to="/members" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Members
                </NavLink>
                <NavLink to="/books" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Books
                </NavLink>
                <NavLink to="/loans" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Loans
                </NavLink>
                <NavLink to="/reservations" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Reservations
                </NavLink>
                <NavLink to="/fines" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Fines
                </NavLink>
                <NavLink to="/staff" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Staff
                </NavLink>
              </>
            )}
          </>
        )}
      </nav>
      <div className="navbar-auth">
        {user ? (
          <>
            <span className="navbar-user">
              {user.name} ({user.role})
            </span>
            <button type="button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
              Login
            </NavLink>
            <NavLink to="/register" className={({ isActive }) => (isActive ? 'active' : '')}>
              Register
            </NavLink>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar
