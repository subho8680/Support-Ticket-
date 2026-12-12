import type { Ticket, TicketMessage, User } from '../types'
export const demoUsers: Record<string, { password: string; user: User }> = {
  'maya@supportflow.dev': { password: 'demo123', user: { id: 1, name: 'Maya Patel', email: 'maya@supportflow.dev', role: 'USER' } },
  'alex@supportflow.dev': { password: 'demo123', user: { id: 2, name: 'Alex Morgan', email: 'alex@supportflow.dev', role: 'AGENT' } },
  'admin@supportflow.dev': { password: 'demo123', user: { id: 3, name: 'Jordan Lee', email: 'admin@supportflow.dev', role: 'ADMIN' } }
}
export const agents: User[] = [demoUsers['alex@supportflow.dev'].user, { id: 4, name: 'Priya Shah', email: 'priya@supportflow.dev', role: 'AGENT' }, { id: 5, name: 'Owen Wright', email: 'owen@supportflow.dev', role: 'AGENT' }]
export let tickets: Ticket[] = [
  { id: 1048, number: 'SUP-1048', title: 'Unable to export monthly report', description: 'The Export CSV button completes loading but no file is downloaded. I have tried Chrome and Safari.', category: 'Technical issue', priority: 'HIGH', status: 'IN_PROGRESS', createdAt: '2026-11-30T09:24:00Z', updatedAt: '2026-11-30T10:02:00Z', customer: demoUsers['maya@supportflow.dev'].user, assignedAgent: agents[0] },
  { id: 1047, number: 'SUP-1047', title: 'Question about invoice details', description: 'Could you clarify the additional line item on my latest invoice?', category: 'Billing', priority: 'MEDIUM', status: 'WAITING', createdAt: '2026-11-29T16:10:00Z', updatedAt: '2026-11-29T16:10:00Z', customer: { id: 6, name: 'Noah Williams', email: 'noah@example.com', role: 'USER' }, assignedAgent: agents[1] },
  { id: 1046, number: 'SUP-1046', title: 'Workspace member cannot sign in', description: 'A teammate is receiving an invalid credentials message.', category: 'Account access', priority: 'URGENT', status: 'OPEN', createdAt: '2026-11-29T12:42:00Z', updatedAt: '2026-11-29T12:42:00Z', customer: { id: 7, name: 'Lina Chen', email: 'lina@example.com', role: 'USER' } },
  { id: 1045, number: 'SUP-1045', title: 'How can I change the billing owner?', description: 'I need to move billing ownership to another administrator.', category: 'Billing', priority: 'LOW', status: 'RESOLVED', createdAt: '2026-11-27T11:05:00Z', updatedAt: '2026-11-27T11:05:00Z', customer: demoUsers['maya@supportflow.dev'].user, assignedAgent: agents[0] }
]
export const messages: Record<number, TicketMessage[]> = { 1048: [
  { id: 1, body: 'Hi, I cannot download the report from the analytics page. The request appears to finish but no file comes through.', createdAt: '2026-11-30T09:24:00Z', sender: demoUsers['maya@supportflow.dev'].user },
  { id: 2, body: 'Thanks for the detail, Maya. I can reproduce this and am checking the export service now. I will keep you posted.', createdAt: '2026-11-30T10:02:00Z', sender: agents[0] }
] }
