import { apiClient } from './client'

export const StaffApi = {
  async getAll() {
    const res = await apiClient.get('/staff')
    return res.data
  },
  async getById(id) {
    const res = await apiClient.get(`/staff/${id}`)
    return res.data
  },
  async create(staff) {
    const res = await apiClient.post('/staff', staff)
    return res.data
  },
  async update(id, staff) {
    const res = await apiClient.put(`/staff/${id}`, staff)
    return res.data
  },
  async remove(id) {
    await apiClient.delete(`/staff/${id}`)
  },
}
