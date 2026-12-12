import { Avatar, Button, Form, Input, Modal, Table, message } from 'antd'
import { Plus, UserRoundCheck } from 'lucide-react'
import { useState } from 'react'
import { useAgents, useCreateAgent, useTickets } from '../../hooks/useSupportFlow'
import { useAuthStore } from '../../store/authStore'

export function AgentsPage() {
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()
  const create = useCreateAgent()
  const { data: agents = [], isLoading } = useAgents()
  const { user } = useAuthStore()
  const { data: tickets = [] } = useTickets(user.role, user.id)

  return <div className="page-enter">
    <section className="page-title-row"><div><span className="eyebrow purple">TEAM DIRECTORY</span><h2>Support agents</h2><p>See who is on the team and how work is distributed.</p></div><Button type="primary" className="primary-button" icon={<Plus size={17} />} onClick={() => setOpen(true)}>Create agent</Button></section>
    <section className="surface table-surface agents-table"><Table rowKey="id" dataSource={agents} loading={isLoading} pagination={false} columns={[
      { title: 'Agent', render: (_, agent) => <div className="agent-person"><Avatar>{agent.name.split(' ').map((name: string) => name[0]).join('')}</Avatar><div><b>{agent.name}</b><span>{agent.email}</span></div></div> },
      { title: 'Assigned tickets', render: (_, agent) => tickets.filter((ticket) => ticket.assignedAgent?.id === agent.id).length },
      { title: 'Workload', render: (_, agent) => { const count = tickets.filter((ticket) => ticket.assignedAgent?.id === agent.id).length; return <div className="workload"><i><span style={{ width: `${Math.min(100, count * 28)}%` }} /></i><span>{count < 3 ? 'Light' : count < 5 ? 'Balanced' : 'Busy'}</span></div> } }
    ]} /></section>
    <Modal open={open} onCancel={() => setOpen(false)} footer={null} centered title={<div className="modal-title"><span><UserRoundCheck size={19} /></span><div><b>Create support agent</b><small>They will receive an invitation to join.</small></div></div>}>
      <Form form={form} layout="vertical" onFinish={(values) => create.mutate(values, { onSuccess: () => { message.success('Agent account created'); form.resetFields(); setOpen(false) }, onError: (error) => message.error(error.message) })}>
        <Form.Item name="name" label="Full name" rules={[{ required: true }]}><Input size="large" placeholder="Agent name" /></Form.Item>
        <Form.Item name="email" label="Email address" rules={[{ required: true, type: 'email' }]}><Input size="large" placeholder="agent@company.com" /></Form.Item>
        <Form.Item name="password" label="Temporary password" rules={[{ required: true, min: 8, message: 'Use at least 8 characters' }]}><Input.Password size="large" placeholder="At least 8 characters" /></Form.Item>
        <Button type="primary" className="primary-button" htmlType="submit" block loading={create.isPending}>Create agent</Button>
      </Form>
    </Modal>
  </div>
}
