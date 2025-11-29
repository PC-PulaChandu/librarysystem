import { apiClient } from './client'

export const FineApi = {
  async getAll() {
    const res = await apiClient.get('/fines')
    return res.data
  },
  async getById(id) {
    const res = await apiClient.get(`/fines/${id}`)
    return res.data
  },
  async create(payload) {
    // { loanId, amount }
    const res = await apiClient.post('/fines', payload)
    return res.data
  },
  async markPaid(id) {
    const res = await apiClient.post(`/fines/${id}/pay`)
    return res.data
  },
}
