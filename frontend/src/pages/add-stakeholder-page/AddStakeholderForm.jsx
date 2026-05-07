import { Button, DatePicker, Form, Input, InputNumber, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { AiOutlineSearch } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import { addStakeholder } from '@/redux/stakeholders/stakeholderSlice'
import { selectStakeholderError } from '@/redux/stakeholders/stakeholdersSelectors'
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

export default function AddStakeholderForm() {
  const [form] = Form.useForm()
  const stakeholderError = useSelector(selectStakeholderError)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const onFinishAdd = async (values) => {
    try {
      await dispatch(addStakeholder(values))
      message.success('Başarıyla Eklendi.')
      navigate('/stakeholders')
    } catch (error) {
      if (stakeholderError) {
        message.error(stakeholderError)
      } else {
        message.error('Bir hata oluştu.')
      }
    }
  }

  return (
    <div className="flex flex-col items-start">
      <div className="h-full w-full">
        <Form
          onFinish={onFinishAdd}
          className="p-10"
          validateMessages={validateMessages}
          form={form}
          labelCol={{ span: 8 }} // Etiketlerin genişliği
          // wrapperCol={{ span: 12 }} // Form elemanlarının genişliği
          labelAlign="left" // Etiketlerin sola yaslanması
        >
          <div className="flex justify-between space-x-5">
            {/* Kişisel Bilgiler */}
            <div className="w-1/2 items-start max-w-[600px]">
              <h2 className="underline mb-5">Kişisel Bilgiler</h2>
              <div className="flex justify-between">
                <Form.Item
                  name="nationalIdNumber"
                  label="TCKN"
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
                <Form.Item>
                  <Button>
                    <AiOutlineSearch />
                  </Button>
                </Form.Item>
              </div>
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
              {/* <Form.Item
                name="photo"
                label="Fotoğraf"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Upload action="/upload.do" listType="picture-card">
                  <button
                    style={{
                      border: 0,
                      background: 'none'
                    }}
                    type="button"
                  >
                    <PlusOutlined />
                    <div
                      style={{
                        marginTop: 8
                      }}
                    >
                      Upload
                    </div>
                  </button>
                </Upload>
              </Form.Item> */}
            </div>
            {/* Hane Bilgisi */}
            <div className="w-1/2">
              <h2 className="underline mb-5">Hane Bilgisi</h2>
              <Form.Item
                name={'district'}
                label="Mahalle"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name={'street'}
                label="Cadde/Sokak"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name={'apartmentNumber'}
                label="Bina No:"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name={'apartmentName'}
                label="Bina Adı"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name={'homeNumber'}
                label="Daire No"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Input />
              </Form.Item>
              {/* <Form.Item
                name={['user', 'photo']}
                label="Fotoğraf"
                rules={[
                  {
                    required: false
                  }
                ]}
              >
                <Upload action="/upload.do" listType="picture-card">
                  <button
                    style={{
                      border: 0,
                      background: 'none'
                    }}
                    type="button"
                  >
                    <PlusOutlined />
                    <div
                      style={{
                        marginTop: 8
                      }}
                    >
                      Upload
                    </div>
                  </button>
                </Upload>
              </Form.Item> */}
            </div>
          </div>
          <div>
            <Form.Item label="Açıklama" name="description">
              <Input />
            </Form.Item>
          </div>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Kaydet
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}
