import { apiClient } from './client'

export const MemberApi = {
  async getAll() {
    const res = await apiClient.get('/members')
    return res.data
  },
  async getById(id) {
    const res = await apiClient.get(`/members/${id}`)
    return res.data
  },
  async create(member) {
    const res = await apiClient.post('/members', member)
    return res.data
  },
  async update(id, member) {
    const res = await apiClient.put(`/members/${id}`, member)
    return res.data
  },
  async remove(id) {
    await apiClient.delete(`/members/${id}`)
  },
  async getLoans(id) {
    const res = await apiClient.get(`/members/${id}/loans`)
    return res.data
  },
  async getReservations(id) {
    const res = await apiClient.get(`/members/${id}/reservations`)
    return res.data
  },
  async getFines(id) {
    const res = await apiClient.get(`/members/${id}/fines`)
    return res.data
  },
}
