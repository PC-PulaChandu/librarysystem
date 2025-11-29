import { apiClient } from './client'

export const LoanApi = {
  async getAll() {
    const res = await apiClient.get('/loans')
    return res.data
  },
  async getById(id) {
    const res = await apiClient.get(`/loans/${id}`)
    return res.data
  },
  async create(payload) {
    // { memberId, staffId, bookIds: number[], returnDate }
    const res = await apiClient.post('/loans', payload)
    return res.data
  },
  async markReturned(id) {
    const res = await apiClient.post(`/loans/${id}/return`)
    return res.data
  },
  async getOverdue() {
    const res = await apiClient.get('/loans/overdue')
    return res.data
  },
}
