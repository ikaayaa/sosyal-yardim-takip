import { Form, Table, Button, Input } from 'antd'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getDefinedDonations,
  updatedDefinedDonation
} from '../../redux/defined-donations/definedDonationSlice'
import {
  getDefinedDonation,
  selectDefinedDonationStatus,
  selectDefinedDonationError
} from '../../redux/defined-donations/definedDonationSelectors'
import DefinedDonationModal from './DefinedDonationModal'
export default function DefinedDonationTable() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [editForm] = Form.useForm()
  const dispatch = useDispatch()
  const definedDonationItems = useSelector(getDefinedDonation)
  const definedDonationStatus = useSelector(selectDefinedDonationStatus)
  const definedDonationError = useSelector(selectDefinedDonationError)
  const [editingRow, setEditingRow] = useState({})

  //* get-all defined-dnations
  useEffect(() => {
    if (definedDonationStatus === 'idle') {
      dispatch(getDefinedDonations())
    }
  }, [definedDonationStatus, dispatch])

  //* Update - Güncelleme
  const onFinishUpdate = (values) => {
    dispatch(updatedDefinedDonation({ ...editingRow, ...values }))
    setEditingRow(null)
  }

  //* Tablonun kolonları
  const columns = [
    {
      title: 'Yardım Türü Adı',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="name"
              className="mb-0"
              rules={[
                { required: true, message: 'Lütfen Yardım türü adı giriniz.' }
              ]}
            >
              <Input />
            </Form.Item>
          )
        } else {
          return <p>{record.name}</p>
        }
      }
    },
    {
      title: 'Minimum Puan',
      dataIndex: 'minScore',
      key: 'minScore',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="minScore"
              className="mb-0"
              rules={[{ required: true, message: 'Minimum puanı giriniz.' }]}
            >
              <Input />
            </Form.Item>
          )
        } else {
          return <p>{record.minScore}</p>
        }
      }
    },
    {
      title: 'Azami Puan',
      dataIndex: 'maxScore',
      key: 'maxScore',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="maxScore"
              className="mb-0"
              rules={[
                { required: true, message: 'Lütfen Yardım türü adı giriniz.' }
              ]}
            >
              <Input />
            </Form.Item>
          )
        } else {
          return <p>{record.maxScore}</p>
        }
      }
    },
    {
      title: 'Yapılacak İşlem',
      dataIndex: 'action',
      key: 'action',
      render: (_, record) => {
        return (
          <div>
            {record._id === editingRow?._id ? (
              <>
                <Button
                  type="text"
                  onClick={() => {
                    editForm
                      .validateFields()
                      .then((values) => {
                        onFinishUpdate(values)
                      })
                      .catch((info) => {
                        console.log('Validate Failed', info)
                      })
                  }}
                >
                  Kaydet
                </Button>
                <Button type="text" onClick={() => setEditingRow(null)}>
                  İptal
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="text"
                  onClick={() => {
                    setEditingRow(record)
                    editForm.setFieldsValue({ name: record.name })
                  }}
                >
                  Düzenle
                </Button>
                <Button type="text" onClick={() => handleDelete(record._id)}>
                  Sil
                </Button>
              </>
            )}
          </div>
        )
      }
    }
  ]
  return (
    <div className="p-3">
      <Form form={editForm} component={false}>
        {definedDonationItems && (
          <Table
            bordered
            columns={columns}
            dataSource={definedDonationItems}
            rowKey="_id"
            pagination={false}
            loading={definedDonationStatus === 'loading'}
            locale={{
              emptyText:
                definedDonationStatus === 'failed'
                  ? `${definedDonationError}: Veri Çekme İşlemi Başarısız`
                  : 'Veri Bulunamadı'
            }}
          />
        )}
      </Form>
      {definedDonationStatus !== 'failed' && (
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsAddModalVisible(true)}
        >
          Ekle
        </Button>
      )}
      <DefinedDonationModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
