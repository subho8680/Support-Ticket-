export type Role = 'USER' | 'AGENT' | 'ADMIN'
export type Status = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'WAITING' | 'RESOLVED' | 'CLOSED'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
export interface User { id: number; name: string; email: string; role: Role }
export interface Ticket { id: number; number: string; title: string; description: string; category: string; priority: Priority; status: Status; createdAt: string; updatedAt: string; customer: User; assignedAgent?: User }
export interface TicketMessage { id: number; body: string; createdAt: string; sender: User }
export interface Category { id: number; name: string }
export interface AuthSession { token: string; user: User }
