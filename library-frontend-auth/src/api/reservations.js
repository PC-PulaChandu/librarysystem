import { apiClient } from './client'

export const ReservationApi = {
  async getAll() {
    const res = await apiClient.get('/reservations')
    return res.data
  },
  async getById(id) {
    const res = await apiClient.get(`/reservations/${id}`)
    return res.data
  },
  async create(payload) {
    // { memberId, bookId }
    const res = await apiClient.post('/reservations', payload)
    return res.data
  },
  async cancel(id) {
    const res = await apiClient.post(`/reservations/${id}/cancel`)
    return res.data
  },
  async fulfill(id) {
    const res = await apiClient.post(`/reservations/${id}/fulfill`)
    return res.data
  },
}
