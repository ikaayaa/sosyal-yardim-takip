import { Modal, Form, Input, Button, message } from 'antd'
import { useDispatch } from 'react-redux'
import { addUser } from '@/redux/users/userSlice'

export default function AddUserModal({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const dispatch = useDispatch()
  const [form] = Form.useForm()

  const onFinishAdd = (values) => {
    dispatch(addUser(values))
    message.success('Başarıyla Eklendi.')
    form.resetFields()
    setIsAddModalVisible(false)
  }

  return (
    <Modal
      title="Yeni Kullanıcı Ekle"
      open={isAddModalVisible}
      onCancel={() => {
        setIsAddModalVisible(false)
      }}
      footer={null}
    >
      <Form onFinish={onFinishAdd} layout="vertical" form={form}>
        <Form.Item name="name" label="Adı">
          <Input />
        </Form.Item>
        <Form.Item name="surname" label="Soyadı">
          <Input />
        </Form.Item>
        <Form.Item name="username" label="Kullanıcı Adı">
          <Input />
        </Form.Item>
        <Form.Item name="email" label="E-Mail">
          <Input />
        </Form.Item>
        <Form.Item name="password" label="Parola">
          <Input.Password />
        </Form.Item>
        <Form.Item name="passwordAgain" label="Parola Tekrar">
          <Input.Password />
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
