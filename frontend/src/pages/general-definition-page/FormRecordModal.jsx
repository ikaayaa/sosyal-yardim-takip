import { Form, Input, InputNumber, Modal, message, Button, Select } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { addFormRecord } from '@/redux/form-records/formRecordSlice'
import { getFormRecordMaster } from '@/redux/form-record-masters/formRecordMasterSelectors'

export default function FormRecordModal({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const dispatch = useDispatch()
  const [form] = Form.useForm()
  const formRecordMasterOptions = useSelector(getFormRecordMaster).map(
    (item) => ({
      label: item.name,
      value: item._id
    })
  )

  //* Add - Form Kayıt Ekleme
  const onFinishAdd = (values) => {
    dispatch(addFormRecord(values))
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
          name="masterId"
          label="Ana Kategori Adı"
          rules={[{ required: false, message: 'Lütfen ana kategori seçiniz' }]}
        >
          <Select
            options={formRecordMasterOptions}
            placeholder="Ana Kategori seçiniz"
          />
        </Form.Item>
        <Form.Item
          name="name"
          label="Alt Kategori Adı"
          rules={[{ required: true, message: 'Lütfen alt kategori adı girin' }]}
        >
          <Input placeholder="Alt Kategori adını giriniz." />
        </Form.Item>

        <Form.Item
          name="score"
          label="Puanı"
          rules={[{ required: false, message: 'Lütfen puanını girin' }]}
        >
          <InputNumber controls={false} placeholder="Puanı giriniz." />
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
