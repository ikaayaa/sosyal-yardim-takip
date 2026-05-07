import { Form, Input, Modal, message, Button } from 'antd'
import { useDispatch } from 'react-redux'
import { addFormRecordMaster } from '@/redux/form-record-masters/formRecordMasterSlice'

export default function FormRecordCategoryModal({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const dispatch = useDispatch()
  const [form] = Form.useForm()

  //* Add - Form Kayıt Ekleme
  const onFinishAdd = (values) => {
    dispatch(addFormRecordMaster(values))
    form.resetFields()
    message.success('Kategori başarıyla eklendi.')
    setIsAddModalVisible(false)
  }

  return (
    <Modal
      title="Yeni Kategori Ekleme"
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
          rules={[
            { required: true, message: 'Lütfen Form Kayıt Kategori adı girin' }
          ]}
        >
          <Input placeholder="Kategori adını giriniz." />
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
