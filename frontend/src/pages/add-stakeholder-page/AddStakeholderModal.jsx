import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  message
} from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import {
  addStakeholder,
  getStakeholders
} from '@/redux/stakeholders/stakeholderSlice'
// import { selectStakeholderError } from '@/redux/stakeholders/stakeholdersSelectors'

const validateMessages = {
  required: '${label} is required!',
  types: {
    email: '${label} is not a valid email!',
    number: '${label} is not a valid number!'
  },
  number: {
    range: '${label} must be between ${min} and ${max}'
  }
}

export default function AddStakeholderForm({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const [form] = Form.useForm()
  const dispatch = useDispatch()
  // const stakeholderError = useSelector(selectStakeholderError)

  // Yeni Paydaş Ekleme
  const onFinishAdd = async (values) => {
    try {
      const response = await dispatch(addStakeholder(values)).unwrap()
      if (!response.ok) {
        const errorData = await response.json()
        const errorMessage = errorData.details || 'Kullanıcı var'
        message.error(errorMessage)
        console.log(errorMessage)
      }
      form.resetFields()
      message.success('Başarıyla Eklendi.')
      setIsAddModalVisible(false)
    } catch (error) {
      const errorMessage = error.message || 'Paydaş mevcut'
      message.error(errorMessage)
    }
    dispatch(getStakeholders())
  }

  return (
    <Modal
      title="Yeni Paydaş Ekleme"
      open={isAddModalVisible}
      onCancel={() => {
        setIsAddModalVisible(false)
      }}
      destroyOnClose
      footer={null}
    >
      <Form
        onFinish={onFinishAdd}
        className="p-10"
        validateMessages={validateMessages}
        form={form}
        labelCol={{ span: 10 }} // Etiketlerin genişliği
        wrapperCol={{ span: 10 }} // Form elemanlarının genişliği
        labelAlign="left" // Etiketlerin sola yaslanması
      >
        <div className="flex flex-col gap-y-5">
          {/* Kişisel Bilgiler */}
          <div>
            <h2 className="underline text-xl mb-5">Kişisel Bilgiler</h2>
            <Form.Item
              name="nationalIdNumber"
              label="TC Kimlik Numarası"
              rules={[
                {
                  required: true,
                  message: 'TCKN alanı boş geçilemez.'
                },
                {
                  validator: (_, value) =>
                    !value ||
                    (value.toString().length === 11 && /^\d+$/.test(value))
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error('TCKN 11 rakamdan oluşmalıdır.')
                        )
                }
              ]}
            >
              <InputNumber controls={false} />
            </Form.Item>
            <Form.Item
              name="birthDate"
              label="Doğum Tarihi"
              rules={[
                {
                  type: 'date',
                  required: true,
                  message: 'Doğum Tarihi boş geçilemez'
                }
              ]}
            >
              <DatePicker placeholder="Tarih Giriniz" />
            </Form.Item>
            {/* <Form.Item>
              <Button>
                <AiOutlineSearch />
              </Button>
            </Form.Item> */}
            <Form.Item
              name="name"
              label="Adı"
              rules={[
                {
                  required: true
                }
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="surname"
              label="Soyadı"
              rules={[
                {
                  required: true
                }
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="phoneNumber"
              label="Telefon Numarası"
              rules={[
                {
                  required: false,
                  message: 'Telefon Numarası eklemelisiniz.'
                }
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          {/* Hane Bilgisi */}
          <div>
            <h2 className="underline text-xl mb-5">Hane Bilgisi</h2>
            <Form.Item name={'district'} label="Mahalle">
              <Input />
            </Form.Item>
            <Form.Item name={'street'} label="Cadde/Sokak">
              <Input />
            </Form.Item>
            <Form.Item
              name={'apartmentNumber'}
              label="Apartman/Daire No:"
              rules={[
                {
                  required: false
                }
              ]}
            >
              <Input />
            </Form.Item>
          </div>
        </div>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Kaydet
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  )
}
