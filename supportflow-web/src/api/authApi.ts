import { authClient } from './axiosInstance'
import type { AuthSession, User } from '../types'
const unwrap = <T,>(data: { data: T }) => data.data
export const authApi = {
  login: async (email: string, password: string): Promise<AuthSession> => { const { data } = await authClient.post('/api/auth/login', { email, password }); const payload = unwrap<{ token: string; userId: number; name: string; email: string; role: User['role'] }>(data); return { token: payload.token, user: { id: payload.userId, name: payload.name, email: payload.email, role: payload.role } } },
  register: async (name: string, email: string, password: string) => { await authClient.post('/api/auth/register', { name, email, password }) },
  createAgent: async (values: { name: string; email: string; password: string }) => { await authClient.post('/api/auth/admin/registerAgent', values) },
  getUsers: async (): Promise<User[]> => { const { data } = await authClient.get('/api/auth/getAll'); return unwrap(data) }
}
