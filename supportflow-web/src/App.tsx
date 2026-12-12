import { ConfigProvider, Spin } from 'antd'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './layouts/AppShell'
import { AgentsPage } from './pages/agents/AgentsPage'
import { LoginPage, RegisterPage } from './pages/auth/AuthPages'
import { CategoriesPage } from './pages/categories/CategoriesPage'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { CreateTicketPage, TicketDetailPage, TicketsPage } from './pages/tickets/TicketPages'
import { useAuthStore } from './store/authStore'
import type { Role } from './types'
function Guard({ children, roles }: { children: React.ReactNode; roles?: Role[] }) { const { token, user, hydrated } = useAuthStore(); if (!hydrated) return <div className="page-spinner"><Spin /></div>; if (!token) return <Navigate to="/login" replace />; if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />; return children }
function Public({ children }: { children: React.ReactNode }) { return useAuthStore.getState().token ? <Navigate to="/dashboard" replace /> : children }
export default function App() { return <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', colorInfo: '#4f46e5', fontFamily: 'DM Sans, sans-serif', borderRadius: 10, colorText: '#172033' } }}><Routes><Route path="/login" element={<Public><LoginPage /></Public>} /><Route path="/register" element={<Public><RegisterPage /></Public>} /><Route element={<Guard><AppShell /></Guard>}><Route path="/dashboard" element={<DashboardPage />} /><Route path="/tickets" element={<TicketsPage />} /><Route path="/tickets/create" element={<Guard roles={['USER']}><CreateTicketPage /></Guard>} /><Route path="/tickets/:id" element={<TicketDetailPage />} /><Route path="/agents" element={<Guard roles={['ADMIN']}><AgentsPage /></Guard>} /><Route path="/categories" element={<Guard roles={['ADMIN']}><CategoriesPage /></Guard>} /></Route><Route path="*" element={<Navigate to="/dashboard" replace />} /></Routes></ConfigProvider> }
