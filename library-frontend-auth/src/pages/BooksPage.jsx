import React, { useEffect, useState } from 'react'
import { BookApi } from '../api/books'
import DataTable from '../components/DataTable'

const emptyBook = {
  title: '',
  author: '',
  publisher: '',
  year: '',
  status: 'Available',
}

const BooksPage = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [form, setForm] = useState(emptyBook)
  const [editingId, setEditingId] = useState(null)

  const loadBooks = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await BookApi.getAll()
      setBooks(data)
    } catch (err) {
      console.error(err)
      setError('Failed to load books. Implement /api/books in backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setError('')
      const payload = {
        ...form,
        year: Number(form.year),
      }
      if (editingId) {
        await BookApi.update(editingId, payload)
      } else {
        await BookApi.create(payload)
      }
      setForm(emptyBook)
      setEditingId(null)
      loadBooks()
    } catch (err) {
      console.error(err)
      setError('Failed to save book.')
    }
  }

  const handleEdit = (book) => {
  const id = book.bookId ?? book.book_ID ?? book.bookID ?? book.id
  setEditingId(id)
  setForm({
    title: book.title,
    author: book.author,
    publisher: book.publisher,
    year: book.year,
    status: book.status,
  })
}


  const handleDelete = async (book) => {
  if (!window.confirm('Delete this book?')) return
  try {
    const id = book.bookId ?? book.book_ID ?? book.bookID ?? book.id
    await BookApi.remove(id)
    loadBooks()
  } catch (err) {
    console.error(err)
    setError('Failed to delete book.')
  }
}


  const filtered = books.filter((b) => {
    const term = search.toLowerCase()
    const matchesSearch =
      b.title?.toLowerCase().includes(term) ||
      b.author?.toLowerCase().includes(term) ||
      String(b.book_ID || b.id).includes(term)
    const matchesStatus = statusFilter ? b.status === statusFilter : true
    return matchesSearch && matchesStatus
  })

 const columns = [
  {
    key: 'id',
    header: 'ID',
    render: (_v, row) =>
      row.bookId ?? row.book_ID ?? row.bookID ?? row.id,
  },
  { key: 'title', header: 'Title' },
  { key: 'author', header: 'Author' },
  { key: 'publisher', header: 'Publisher' },
  { key: 'year', header: 'Year' },
  { key: 'status', header: 'Status' },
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
      <h2>Books (Staff only)</h2>
      <section className="card">
        <div className="card-header">
          <h3>{editingId ? 'Edit Book' : 'Add Book'}</h3>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>
          <label>
            Author
            <input name="author" value={form.author} onChange={handleChange} required />
          </label>
          <label>
            Publisher
            <input name="publisher" value={form.publisher} onChange={handleChange} />
          </label>
          <label>
            Year
            <input type="number" name="year" value={form.year} onChange={handleChange} required />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="Available">Available</option>
              <option value="Borrowed">Borrowed</option>
              <option value="Reserved">Reserved</option>
            </select>
          </label>
          <div className="form-actions">
            <button type="submit">{editingId ? 'Update' : 'Create'}</button>
            {editingId && (
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setEditingId(null)
                  setForm(emptyBook)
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
          <h3>All Books</h3>
          <div className="filters">
            <input
              placeholder="Search by title, author or id"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Status</option>
              <option value="Available">Available</option>
              <option value="Borrowed">Borrowed</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        <DataTable columns={columns} data={filtered} />
      </section>
    </div>
  )
}

export default BooksPage
