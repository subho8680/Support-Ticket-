import { Alert, Button, Empty, Form, Input, Modal, Table, message } from 'antd'
import { Plus, Tags } from 'lucide-react'
import { useState } from 'react'
import { useCategories, useCreateCategory } from '../../hooks/useSupportFlow'

export function CategoriesPage() {
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm<{ name: string }>()
  const { data: categories = [], isLoading, isError } = useCategories()
  const create = useCreateCategory()

  const closeModal = () => {
    form.resetFields()
    setOpen(false)
  }

  return <div className="page-enter">
    <section className="page-title-row">
      <div><span className="eyebrow purple">TICKET SETTINGS</span><h2>Categories</h2><p>Manage the topics customers can choose when creating a ticket.</p></div>
      <Button type="primary" className="primary-button" icon={<Plus size={17} />} onClick={() => setOpen(true)}>Add category</Button>
    </section>
    <section className="surface table-surface categories-table">
      {isError ? <Alert type="error" showIcon message="Could not load categories" description="Check that Ticket Service is running and try again." /> : categories.length || isLoading ? <Table rowKey="id" dataSource={categories} loading={isLoading} pagination={false} columns={[
        { title: 'Category', render: (_, category) => <div className="category-name"><span><Tags size={17} /></span><b>{category.name}</b></div> },
        { title: 'Category ID', dataIndex: 'id', render: (id: number) => <span className="muted">#{id}</span> }
      ]} /> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No categories yet. Add one to help customers route their tickets." />}
    </section>
    <Modal open={open} onCancel={closeModal} footer={null} centered title={<div className="modal-title"><span><Tags size={19} /></span><div><b>Add category</b><small>Make a new topic available on ticket forms.</small></div></div>}>
      <Form form={form} layout="vertical" onFinish={({ name }) => create.mutate(name.trim(), {
        onSuccess: () => {
          message.success('Category added')
          closeModal()
        },
        onError: (error) => message.error(error.message)
      })}>
        <Form.Item name="name" label="Category name" rules={[
          { required: true, whitespace: true, message: 'Enter a category name' },
          { max: 80, message: 'Category names must be 80 characters or fewer' }
        ]}>
          <Input size="large" maxLength={80} placeholder="e.g. Billing" />
        </Form.Item>
        <Button type="primary" className="primary-button" htmlType="submit" block loading={create.isPending}>Add category</Button>
      </Form>
    </Modal>
  </div>
}
