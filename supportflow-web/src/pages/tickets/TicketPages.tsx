import { Alert, Button, Descriptions, Empty, Form, Input, Select, Skeleton, Space, message } from 'antd'
import { ArrowLeft, CalendarDays, CircleAlert, FileText, MessageCircle, Send, UserRound } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PriorityBadge, StatusBadge } from '../../components/StatusBadge'
import { TicketTable } from '../../components/TicketTable'
import { useAgents, useCategories, useMessages, useTicket, useTicketActions, useTickets } from '../../hooks/useSupportFlow'
import { useAuthStore } from '../../store/authStore'
import type { Priority, Status, Ticket, User } from '../../types'

const title: Record<User['role'], string> = { USER: 'My tickets', AGENT: 'Assigned tickets', ADMIN: 'All tickets' }
const statusOptions: Status[] = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']
const priorityOptions: Priority[] = ['LOW', 'MEDIUM', 'HIGH']

function withAgentNames(tickets: Ticket[], agents: User[]) {
  return tickets.map((ticket) => {
    const assignedAgent = ticket.assignedAgent ? agents.find((agent) => agent.id === ticket.assignedAgent?.id) ?? ticket.assignedAgent : undefined
    return { ...ticket, assignedAgent }
  })
}

export function TicketsPage() {
  const { user } = useAuthStore()
  const { data = [], isLoading, isError } = useTickets(user.role, user.id)
  const { data: agents = [] } = useAgents()
  const tickets = withAgentNames(data, agents)
  return <div className="page-enter"><section className="page-title-row"><div><span className="eyebrow purple">TICKET CENTER</span><h2>{title[user.role]}</h2><p>{user.role === 'USER' ? 'A complete view of your conversations with support.' : 'Search and stay on top of every support request.'}</p></div>{user.role === 'USER' && <Link to="/tickets/create"><Button type="primary" className="primary-button">Create ticket</Button></Link>}</section><section className="surface table-surface">{isError ? <Alert type="error" showIcon message="Could not load tickets" description="Check that Ticket Service is running on port 8082 and that your login token is valid." /> : <TicketTable tickets={tickets} loading={isLoading} showCustomer={user.role !== 'USER'} showAgent={user.role === 'ADMIN'} />}</section></div>
}

export function CreateTicketPage() {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const { create } = useTicketActions()
  const { data: categories = [], isLoading: categoriesLoading, isError } = useCategories()
  return <div className="page-enter narrow"><Link to="/tickets" className="back-link"><ArrowLeft size={16} /> Back to tickets</Link><div className="form-heading"><span className="eyebrow purple">NEW SUPPORT REQUEST</span><h2>How can we help?</h2><p>Give us a few details and the right person will be in touch.</p></div><section className="surface form-surface">{isError ? <Alert type="error" showIcon message="Could not load ticket categories" description="Create categories in the Ticket Service database, then reload this page." /> : <Form form={form} layout="vertical" onFinish={(values) => create.mutate(values, { onSuccess: (ticket) => { message.success('Ticket created'); navigate(`/tickets/${ticket.id}`) }, onError: (error) => message.error(error.message) })}><Form.Item name="title" label="What do you need help with?" rules={[{ required: true, message: 'Add a brief subject' }]}><Input size="large" placeholder="e.g. I cannot access my reports" /></Form.Item><div className="form-grid"><Form.Item name="categoryId" label="Category" rules={[{ required: true, message: 'Choose a category' }]}><Select size="large" loading={categoriesLoading} placeholder="Select a category" notFoundContent={categoriesLoading ? <Skeleton active paragraph={false} /> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No categories available" />} options={categories.map((category) => ({ value: category.id, label: category.name }))} /></Form.Item><Form.Item name="priority" label="Priority" initialValue="MEDIUM" rules={[{ required: true }]}><Select size="large" options={priorityOptions.map((priority) => ({ value: priority, label: priority[0] + priority.slice(1).toLowerCase() }))} /></Form.Item></div><Form.Item name="description" label="Tell us a little more" rules={[{ required: true, min: 12, message: 'Please include at least a little more detail' }]}><Input.TextArea rows={6} placeholder="Include anything that might help us understand and resolve this faster." showCount maxLength={1000} /></Form.Item><Space><Button type="primary" htmlType="submit" className="primary-button" loading={create.isPending} disabled={!categories.length}>Submit ticket</Button><Button onClick={() => navigate('/tickets')}>Cancel</Button></Space></Form>}</section></div>
}

export function TicketDetailPage() {
  const { id = '' } = useParams()
  const ticketId = Number(id)
  const { user } = useAuthStore()
  const { data: ticket, isLoading, isError } = useTicket(ticketId)
  const { data: thread = [], isLoading: threadLoading } = useMessages(ticketId, user)
  const { data: agents = [] } = useAgents()
  const actions = useTicketActions(ticketId)
  const [form] = Form.useForm()
  if (isLoading) return <div className="detail-loading"><Skeleton active paragraph={{ rows: 10 }} /></div>
  if (isError || !ticket) return <Alert type="error" showIcon message="Ticket could not be loaded" />
  const assignedAgent = ticket.assignedAgent ? agents.find((agent) => agent.id === ticket.assignedAgent?.id) ?? ticket.assignedAgent : undefined
  const isCustomerTicket = user.role === 'USER' && ticket.customer.id === user.id
  const ticketIsFinal = ticket.status === 'RESOLVED' || ticket.status === 'CLOSED'
  const canReply = user.role !== 'USER' || (isCustomerTicket && !ticketIsFinal)
  const customerReplyLocked = isCustomerTicket && ticketIsFinal
  return <div className="page-enter ticket-detail">
    <Link to="/tickets" className="back-link"><ArrowLeft size={16} /> Back to tickets</Link>
    <section className="detail-header">
      <div>
        <div className="ticket-ref">{ticket.number}</div>
        <h2>{ticket.title}</h2>
        <div className="ticket-tags"><StatusBadge status={ticket.status} /><PriorityBadge priority={ticket.priority} /></div>
      </div>
      {user.role === 'ADMIN' && <Select className="assign-select" placeholder="Assign an agent" value={assignedAgent?.id} loading={!agents.length} onChange={(agentId) => actions.assign.mutate(agentId, { onSuccess: () => message.success('Assignment updated'), onError: (error) => message.error(error.message) })} options={agents.map((agent) => ({ value: agent.id, label: agent.name }))} />}
      {user.role === 'AGENT' && <Select className="assign-select" value={ticket.status} onChange={(status) => actions.status.mutate(status, { onSuccess: () => message.success('Status updated'), onError: (error) => message.error(error.message) })} options={statusOptions.map((status) => ({ value: status, label: status.replace('_', ' ') }))} />}
    </section>
    <div className="detail-grid">
      <div className="detail-main">
        <section className="surface description-card">
          <div className="minor-heading"><FileText size={18} /><h3>Description</h3></div>
          <p>{ticket.description}</p>
        </section>
        <section className="surface conversation">
          <div className="section-heading">
            <div><h3>Conversation</h3><p>Keep everyone informed in one thread.</p></div>
            <MessageCircle size={20} />
          </div>
          <div className="messages">
            {threadLoading ? <Skeleton active /> : thread.length ? thread.map((ticketMessage) => <div className={`message ${ticketMessage.sender.role === 'USER' ? 'from-customer' : 'from-team'} ${ticketMessage.sender.id === user.id ? 'from-me' : 'from-other'}`} key={ticketMessage.id}>
              <AvatarName />
              <div>
                <div className="message-meta"><b>{ticketMessage.sender.name}</b><span>{ticketMessage.sender.role === 'USER' ? 'Customer' : 'Support team'} · {new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(ticketMessage.createdAt))}</span></div>
                <p>{ticketMessage.body}</p>
              </div>
            </div>) : <div className="empty-thread">No messages yet.</div>}
          </div>
          {canReply && <Form form={form} onFinish={(values) => actions.reply.mutate(values.body, { onSuccess: () => { form.resetFields(); message.success('Reply sent') }, onError: (error) => message.error(error.message) })}>
            <div className="reply-box">
              <Form.Item name="body" noStyle rules={[{ required: true }]}><Input.TextArea autoSize={{ minRows: 2, maxRows: 5 }} placeholder="Write a reply…" /></Form.Item>
              <Button aria-label="Send reply" type="primary" htmlType="submit" shape="circle" loading={actions.reply.isPending} icon={<Send size={17} />} />
            </div>
          </Form>}
          {customerReplyLocked && <Alert className="resolved-ticket-notice" type="info" showIcon message={`This ticket is ${ticket.status.toLowerCase()}.`} description="Replies are disabled. If you still need help, please create a new ticket." />}
        </section>
      </div>
      <aside>
        <section className="surface details-sidebar">
          <h3>Ticket details</h3>
          <Descriptions column={1} colon={false} size="small">
            <Descriptions.Item label={<><CircleAlert size={15} /> Status</>}><StatusBadge status={ticket.status} /></Descriptions.Item>
            <Descriptions.Item label={<><CircleAlert size={15} /> Priority</>}><PriorityBadge priority={ticket.priority} /></Descriptions.Item>
            <Descriptions.Item label={<><FileText size={15} /> Category</>}>{ticket.category}</Descriptions.Item>
            <Descriptions.Item label={<><CalendarDays size={15} /> Created</>}>{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(ticket.createdAt))}</Descriptions.Item>
            <Descriptions.Item label={<><CalendarDays size={15} /> Last updated</>}>{new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(ticket.updatedAt))}</Descriptions.Item>
          </Descriptions>
        </section>
        <section className="surface requester-card">
          <h3>{user.role === 'USER' ? 'Request details' : 'Requester'}</h3>
          <div className="requester"><AvatarName /><div><b>{ticket.customer.name}</b><span>{ticket.customer.email || `User ID: ${ticket.customer.id}`}</span></div></div>
          {assignedAgent && <div className="assigned"><small>ASSIGNED TO</small><div><AvatarName /><span>{assignedAgent.name}</span></div></div>}
        </section>
      </aside>
    </div>
  </div>
}

function AvatarName() { return <span className="avatar-name"><UserRound size={15} /></span> }
