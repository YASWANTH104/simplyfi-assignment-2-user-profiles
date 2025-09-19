import React, { useEffect } from 'react'
import { Modal, Form, Input } from 'antd'
import '../styles/EditUserModel.css'

export default function EditUserModal({ open, onClose, user, onSave }) {
  const [form] = Form.useForm()

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
        company: user.company?.name,
      })
    } else {
      form.resetFields()
    }
  }, [user, form])

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      onSave({
        ...user,
        name: values.name,
        email: values.email,
        phone: values.phone,
        website: values.website,
        company: { name: values.company },
      })
      onClose()
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <Modal
      title={`Edit ${user?.name || ''}`}
      open={open}
      onOk={handleOk}
      onCancel={onClose}
      okText="Save"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Name is required' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, type: 'email', message: 'Valid email required' },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="Phone">
          <Input />
        </Form.Item>
        <Form.Item name="website" label="Website">
          <Input />
        </Form.Item>
        <Form.Item name="company" label="Company">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  )
}
