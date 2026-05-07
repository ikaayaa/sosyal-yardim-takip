import { Form, Modal, message, Button, Input } from 'antd'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addRole } from '@/redux/roles/roleSlice'

export default function AddRoleModal({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const [form] = Form.useForm()
  const dispatch = useDispatch()

  //* Add - Rol Ekleme
  const onFinishAdd = (values) => {
    dispatch(addRole(values))
    message.success('Başarıyla eklendi.')
    form.resetFields()
    setIsAddModalVisible(false)
  }

  return (
    <Modal
      title="Yeni Dosya Türü Ekleme"
      open={isAddModalVisible}
      onCancel={() => {
        setIsAddModalVisible(false)
      }}
      footer={null}
    >
      <Form onFinish={onFinishAdd} layout="vertical" form={form}>
        <Form.Item
          name="name"
          label="Adı"
          rules={[{ required: true, message: 'Lütfen dosya türü adı girin' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Ekle
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  )
}
