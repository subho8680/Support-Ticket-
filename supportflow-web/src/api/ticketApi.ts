import { ticketClient } from './axiosInstance'
import type { Category, Priority, Status, Ticket, TicketMessage, User } from '../types'

type Envelope<T> = { data: T }
type TicketPayload = {
  id: number
  ticketNumber: string
  title: string
  description: string
  category: { id: number; name: string } | string
  priority: Priority
  status: Status
  createdBy: number
  assignedAgentId?: number | null
  createdAt: string
  updatedAt?: string | null
}
type MessagePayload = { id: number; ticketId: number; senderId: number; message: string; createdAt: string }

const dataOf = <T>(response: { data: Envelope<T> }) => response.data.data
const formatUser = (id: number, role: User['role']): User => ({ id, name: `${role === 'AGENT' ? 'Agent' : 'Customer'} #${id}`, email: '', role })

function toTicket(ticket: TicketPayload): Ticket {
  return {
    id: ticket.id,
    number: ticket.ticketNumber,
    title: ticket.title,
    description: ticket.description,
    category: typeof ticket.category === 'string' ? ticket.category : ticket.category.name,
    priority: ticket.priority,
    status: ticket.status,
    createdAt: ticket.createdAt,
    updatedAt: ticket.updatedAt ?? ticket.createdAt,
    customer: formatUser(ticket.createdBy, 'USER'),
    assignedAgent: ticket.assignedAgentId ? formatUser(ticket.assignedAgentId, 'AGENT') : undefined
  }
}

export const ticketApi = {
  list: async (role: User['role']): Promise<Ticket[]> => {
    const path = role === 'USER' ? '/api/tickets/myTickets' : role === 'AGENT' ? '/api/tickets/assignedTickets' : '/api/tickets/getAllTickets'
    const tickets = dataOf<TicketPayload[]>(await ticketClient.get(path))
    return tickets.map(toTicket)
  },
  get: async (id: number): Promise<Ticket> => toTicket(dataOf<TicketPayload>(await ticketClient.get(`/api/tickets/${id}`))),
  categories: async (): Promise<Category[]> => dataOf<Category[]>(await ticketClient.get('/api/categories')),
  createCategory: async (name: string): Promise<Category> => dataOf<Category>(await ticketClient.post('/api/categories/addCategory', { name })),
  messages: async (id: number, viewer: User): Promise<TicketMessage[]> => {
    const messages = dataOf<MessagePayload[]>(await ticketClient.get(`/api/tickets/${id}/messages`))
    return messages.map((message) => ({
      id: message.id,
      body: message.message,
      createdAt: message.createdAt,
      sender: message.senderId === viewer.id ? viewer : formatUser(message.senderId, viewer.role === 'USER' ? 'AGENT' : 'USER')
    }))
  },
  create: async (values: { title: string; description: string; categoryId: number; priority: Priority }): Promise<Ticket> => toTicket(dataOf<TicketPayload>(await ticketClient.post('/api/tickets/createTicket', values))),
  updateStatus: async (id: number, status: Status) => { await ticketClient.patch(`/api/tickets/${id}/status`, { status }) },
  assign: async (id: number, agentId: number) => { await ticketClient.post(`/api/tickets/${id}/assign`, { agentId }) },
  sendMessage: async (id: number, message: string) => { await ticketClient.post(`/api/tickets/${id}/sendMessage`, { message }) }
}
