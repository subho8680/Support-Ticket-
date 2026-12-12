import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authApi } from '../api/authApi'
import { ticketApi } from '../api/ticketApi'
import type { Priority, Status, User } from '../types'
export const useTickets = (role: User['role'], userId: number) => useQuery({ queryKey: ['tickets', role, userId], queryFn: () => ticketApi.list(role) })
export const useTicket = (id: number) => useQuery({ queryKey: ['ticket', id], queryFn: () => ticketApi.get(id) })
export const useMessages = (id: number, viewer: User) => useQuery({ queryKey: ['messages', id], queryFn: () => ticketApi.messages(id, viewer) })
export const useCategories = () => useQuery({ queryKey: ['categories'], queryFn: ticketApi.categories })
export const useCreateCategory = () => { const queryClient = useQueryClient(); return useMutation({ mutationFn: (name: string) => ticketApi.createCategory(name), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }) }) }
export const useAgents = () => useQuery({ queryKey: ['agents'], queryFn: authApi.getUsers, select: (users) => users.filter((user) => user.role === 'AGENT') })
export const useTicketActions = (id?: number) => { const queryClient = useQueryClient(); const refresh = () => queryClient.invalidateQueries({ queryKey: ['tickets'] }); return {
  create: useMutation({ mutationFn: (v: { title: string; description: string; categoryId: number; priority: Priority }) => ticketApi.create(v), onSuccess: refresh }),
  status: useMutation({ mutationFn: (status: Status) => ticketApi.updateStatus(id!, status), onSuccess: () => { refresh(); queryClient.invalidateQueries({ queryKey: ['ticket', id] }) } }),
  assign: useMutation({ mutationFn: (agentId: number) => ticketApi.assign(id!, agentId), onSuccess: () => { refresh(); queryClient.invalidateQueries({ queryKey: ['ticket', id] }) } }),
  reply: useMutation({ mutationFn: (body: string) => ticketApi.sendMessage(id!, body), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['messages', id] }) })
} }
export const useCreateAgent = () => { const queryClient = useQueryClient(); return useMutation({ mutationFn: authApi.createAgent, onSuccess: () => queryClient.invalidateQueries({ queryKey: ['agents'] }) }) }
