import { Form, message, Modal, Input, Button } from 'antd'
import { useDispatch } from 'react-redux'
import { addDefinedDonation } from '@/redux/defined-donations/definedDonationSlice'

export default function DefinedDonationModal({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const dispatch = useDispatch()
  const [form] = Form.useForm()

  //* Add
  const addFinish = (values) => {
    dispatch(addDefinedDonation(values))
    message.success('Başarıyla eklendi.')
    form.resetFields()
    setIsAddModalVisible(false)
  }
  return (
    <Modal
      title="Yeni Puana Göre Yardım Türü Ekleme"
      open={isAddModalVisible}
      onCancel={() => {
        setIsAddModalVisible(false)
      }}
      footer={null}
    >
      <Form onFinish={addFinish} layout="vertical" form={form}>
        <Form.Item
          name="name"
          label="Adı"
          rules={[{ required: true, message: 'Lütfen Adını giriniz.' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="minScore"
          label="Alt Limit"
          rules={[{ required: true, message: 'Alt Limit Belirleyiniz.' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="maxScore"
          label="Üst Limit"
          rules={[{ required: true, message: 'Üst Limit Belirleyiniz.' }]}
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
