import { create } from 'zustand'
import type { AuthSession } from '../types'
type AuthState = AuthSession & { hydrated: boolean; setSession: (session: AuthSession) => void; logout: () => void }
const saved = localStorage.getItem('supportflow-session')
const initial = saved ? JSON.parse(saved) as AuthSession : null
export const useAuthStore = create<AuthState>((set) => ({
  token: initial?.token ?? '', user: initial?.user ?? { id: 0, name: '', email: '', role: 'USER' }, hydrated: true,
  setSession: (session) => { localStorage.setItem('supportflow-session', JSON.stringify(session)); set(session) },
  logout: () => { localStorage.removeItem('supportflow-session'); set({ token: '', user: { id: 0, name: '', email: '', role: 'USER' } }) }
}))
