import { Button, Form, Input, Modal, Table } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import {
  getFormRecordMaster,
  selectFormRecordMasterStatus,
  selectFormRecordMasterError
} from '@/redux/form-record-masters/formRecordMasterSelectors'
import {
  getFormRecordMasters,
  updateFormRecordMaster,
  deleteFormRecordMaster
} from '@/redux/form-record-masters/formRecordMasterSlice'
import FormRecordMasterModal from './FormRecordMasterModal'

export default function FormRecordCategoryTable() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [editingRow, setEditingRow] = useState({})
  const [editForm] = Form.useForm()
  const dispatch = useDispatch()
  const formRecordMasterItems = useSelector(getFormRecordMaster)
  const formRecordMasterStatus = useSelector(selectFormRecordMasterStatus)
  const formRecordMasterError = useSelector(selectFormRecordMasterError)
  const { confirm } = Modal

  //* get-all records
  useEffect(() => {
    if (formRecordMasterStatus === 'idle') {
      dispatch(getFormRecordMasters())
    }
  }, [formRecordMasterStatus, dispatch])

  //* Update - Güncelleme
  const onFinishUpdate = (values) => {
    dispatch(updateFormRecordMaster({ ...editingRow, ...values }))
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
        dispatch(deleteFormRecordMaster(_id))
      },
      onCancel() {
        console.log('Silme işlemi iptal edildi.')
      }
    })
  }

  //* Tablonun Kolonları
  const columns = [
    {
      title: 'Form Ana Başlık Adı',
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
        {formRecordMasterItems && (
          <Table
            bordered
            columns={columns}
            dataSource={formRecordMasterItems}
            rowKey="_id"
            loading={formRecordMasterStatus === 'loading'}
            locale={{
              emptyText:
                formRecordMasterStatus === 'failed'
                  ? `${formRecordMasterError}`
                  : 'Veri Bulunaması'
            }}
          />
        )}
      </Form>
      {formRecordMasterStatus !== 'failed' && (
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsAddModalVisible(true)}
        >
          Ekle
        </Button>
      )}
      <FormRecordMasterModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
