import { apiClient } from './client'

export const BookApi = {
  async getAll(params = {}) {
    const res = await apiClient.get('/books', { params })
    return res.data
  },
  async getById(id) {
    const res = await apiClient.get(`/books/${id}`)
    return res.data
  },
  async create(book) {
    const res = await apiClient.post('/books', book)
    return res.data
  },
  async update(id, book) {
    const res = await apiClient.put(`/books/${id}`, book)
    return res.data
  },
  async remove(id) {
    await apiClient.delete(`/books/${id}`)
  },
}
