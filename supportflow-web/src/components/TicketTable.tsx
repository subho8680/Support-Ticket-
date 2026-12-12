import { Button, Empty, Input, Select, Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { ArrowUpRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Priority, Status, Ticket } from '../types'
import { PriorityBadge, StatusBadge } from './StatusBadge'

const statuses: Status[] = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']
const priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH']

export function TicketTable({ tickets, showCustomer, showAgent, loading }: { tickets: Ticket[]; showCustomer?: boolean; showAgent?: boolean; loading?: boolean }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>()
  const [priority, setPriority] = useState<Priority>()
  const data = useMemo(() => tickets.filter((ticket) => (!query || `${ticket.number} ${ticket.title}`.toLowerCase().includes(query.toLowerCase())) && (!status || ticket.status === status) && (!priority || ticket.priority === priority)), [tickets, query, status, priority])
  const columns: ColumnsType<Ticket> = [
    { title: 'Ticket', key: 'ticket', render: (_, ticket) => <div className="ticket-cell"><span>{ticket.number}</span><strong>{ticket.title}</strong></div> },
    ...(showCustomer ? [{ title: 'Customer', key: 'customer', render: (_: unknown, ticket: Ticket) => <div className="person-cell"><b>{ticket.customer.name}</b><span>{ticket.customer.email || `User ID: ${ticket.customer.id}`}</span></div> }] : []),
    ...(showAgent ? [{ title: 'Assigned to', key: 'agent', render: (_: unknown, ticket: Ticket) => ticket.assignedAgent ? <div className="agent-inline"><span>{ticket.assignedAgent.name.split(' ').map((name) => name[0]).join('')}</span>{ticket.assignedAgent.name}</div> : <span className="muted">Unassigned</span> }] : []),
    { title: 'Priority', dataIndex: 'priority', render: (value: Priority) => <PriorityBadge priority={value} /> },
    { title: 'Status', dataIndex: 'status', render: (value: Status) => <StatusBadge status={value} /> },
    { title: 'Created', dataIndex: 'createdAt', render: (date: string) => <span className="date-cell">{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date))}</span> },
    { title: 'Last updated', dataIndex: 'updatedAt', render: (date: string) => <span className="date-cell">{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(date))}</span> },
    { title: '', key: 'action', width: 64, render: (_, ticket) => <Link aria-label={`View ${ticket.number}`} to={`/tickets/${ticket.id}`}><Button type="text" shape="circle" icon={<ArrowUpRight size={17} />} /></Link> }
  ]
  return <><div className="table-toolbar"><Input allowClear value={query} onChange={(event) => setQuery(event.target.value)} prefix={<Search size={16} />} placeholder="Search tickets" /><div><Select allowClear placeholder="Status" value={status} onChange={setStatus} options={statuses.map((value) => ({ value, label: value.replace('_', ' ') }))} /><Select allowClear placeholder="Priority" value={priority} onChange={setPriority} options={priorities.map((value) => ({ value, label: value }))} /></div></div><Table className="ticket-table" columns={columns} dataSource={data} rowKey="id" loading={loading} locale={{ emptyText: <Empty description="No tickets found" /> }} pagination={{ pageSize: 6, showSizeChanger: false, hideOnSinglePage: true }} /></>
}
