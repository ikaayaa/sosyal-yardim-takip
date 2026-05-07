import { Button, Form, Input, Modal, Select, Table } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import {
  getFormRecord,
  selectFormRecordStatus,
  selectFormRecordError
} from '@/redux/form-records/formRecordSelectors'
import {
  getFormRecords,
  updateFormRecord,
  deleteFormRecord
} from '@/redux/form-records/formRecordSlice'
import FormRecordModal from './FormRecordModal'
import { getFormRecordMasters } from '@/redux/form-record-masters/formRecordMasterSlice'
import { getFormRecordMaster } from '@/redux/form-record-masters/formRecordMasterSelectors'
export default function FormRecordTable() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [editingRow, setEditingRow] = useState({})
  const [editForm] = Form.useForm()
  const dispatch = useDispatch()
  const formRecordItems = useSelector(getFormRecord)
  const formRecordMasterOptions = useSelector(getFormRecordMaster).map(
    (item) => ({
      label: item.name,
      value: item._id
    })
  )

  const formRecordStatus = useSelector(selectFormRecordStatus)
  const formRecordError = useSelector(selectFormRecordError)
  const { confirm } = Modal

  //* get-all records
  useEffect(() => {
    if (formRecordStatus === 'idle') {
      dispatch(getFormRecords())
      dispatch(getFormRecordMasters())
    }
  }, [formRecordStatus, dispatch])

  //* Update - Güncelleme
  const onFinishUpdate = (values) => {
    dispatch(updateFormRecord({ ...editingRow, ...values }))
    setEditingRow(null)
  }

  //* Delete - Silme
  const handleDelete = (_id) => {
    confirm({
      title: 'Silmek istediğinize emin misiniz?',
      content: 'Bu işlem geri alınamaz.',
      okText: 'Evet',
      okType: 'danger',
      cancelText: 'Hayır',
      onOk() {
        dispatch(deleteFormRecord(_id))
      },
      onCancel() {
        console.log('Silme işlemi iptal edildi.')
      }
    })
  }

  //* Tablonun Kolonları
  const columns = [
    {
      title: 'Ana Kategori',
      dataIndex: 'masterId',
      key: 'masterId',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="masterId"
              className="mb-0"
              rules={[
                {
                  required: true,
                  message: 'Lütfen form türü üst adını giriniz.'
                }
              ]}
            >
              <Select options={formRecordMasterOptions} />
            </Form.Item>
          )
        } else {
          const masterName = formRecordMasterOptions.find(
            (item) => item.value === record.masterId
          )?.label
          return <p>{masterName}</p>
        }
      }
    },
    {
      title: 'Alt Kategori',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="name"
              className="mb-0"
              rules={[
                { required: true, message: 'Lütfen form türü adını giriniz' }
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
      title: 'Puanı',
      dataIndex: 'score',
      key: 'score',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="score"
              className="mb-0"
              rules={[
                {
                  required: true,
                  message: 'Lütfen puanını giriniz.'
                }
              ]}
            >
              <Input />
            </Form.Item>
          )
        } else {
          return <p>{record.score}</p>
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
                        console.log('Validate fields', info)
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
                    editForm.setFieldsValue({
                      name: record.name,
                      masterName: record.masterName,
                      score: record.score
                    })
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
        {formRecordItems && (
          <Table
            bordered
            columns={columns}
            dataSource={formRecordItems}
            rowKey="_id"
            loading={formRecordStatus === 'loading'}
            locale={{
              emptyText:
                formRecordStatus === 'failed'
                  ? `Hata: ${formRecordError}`
                  : 'Veri bulunamadı'
            }}
          />
        )}
      </Form>
      {formRecordStatus !== 'failed' && (
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsAddModalVisible(true)}
        >
          Ekle
        </Button>
      )}
      <FormRecordModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
