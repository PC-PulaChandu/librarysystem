import { apiClient } from './client'

export const AuthApi = {
  async login(payload) {
    // payload: { email, password }
    const res = await apiClient.post('/auth/login', payload)
    return res.data
  },
  async registerMember(payload) {
    // payload: { name, email, password, phone, address, role: 'MEMBER' }
    const res = await apiClient.post('/auth/register/member', payload)
    return res.data
  },
  async registerStaff(payload) {
    // payload: { name, email, password, phone, position, role: 'STAFF' }
    const res = await apiClient.post('/auth/register/staff', payload)
    return res.data
  },
}
