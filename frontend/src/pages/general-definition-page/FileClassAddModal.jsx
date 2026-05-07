import { Form, Input, Modal, message, Button } from 'antd'
import { useDispatch } from 'react-redux'
import { addFileClass } from '@/redux/file-classes/fileClassSlice'

export default function FileClassAddModal({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const dispatch = useDispatch()
  const [form] = Form.useForm()

  //* Add - Dosya Türü Ekleme
  const onFinishAdd = (values) => {
    dispatch(addFileClass(values))
    message.success('Başarıyla Eklendi.')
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
