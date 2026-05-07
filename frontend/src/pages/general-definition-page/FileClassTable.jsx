import { Button, Form, Input, Table, Modal } from 'antd'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getFileClass,
  selectFileClassStatus,
  selectFileClassError
} from '@/redux/file-classes/fileClassSelectors'
import {
  getFileClasses,
  updateFileClass,
  deleteFileClass
} from '@/redux/file-classes/fileClassSlice'
import FileClassAddModal from './FileClassAddModal'

export default function FileClassTable() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [editingRow, setEditingRow] = useState({})
  const [editForm] = Form.useForm()
  const dispatch = useDispatch()
  const fileClassItems = useSelector(getFileClass)
  const fileClassStatus = useSelector(selectFileClassStatus)
  const fileClassError = useSelector(selectFileClassError)
  const { confirm } = Modal

  //* get-all file classes
  useEffect(() => {
    if (fileClassStatus === 'idle') {
      dispatch(getFileClasses())
    }
  }, [fileClassStatus, dispatch])

  //* Update - Güncelleme
  const onFinishUpdate = (values) => {
    dispatch(updateFileClass({ ...editingRow, ...values }))
    setEditingRow(null)
  }

  //* Delete - Dosya Silme
  const handleDelete = (_id) => {
    confirm({
      title: 'Silmek istediğinizden emin misiniz?',
      content: 'Bu işlem geri alınamaz',
      okText: 'Evet',
      okType: 'danger',
      cancelText: 'Hayır',
      onOk() {
        dispatch(deleteFileClass(_id))
      },
      onCancel() {
        console.log('Silme işlemi iptal edildi.')
      }
    })
  }

  //* Tablonun kolonları
  const columns = [
    {
      title: 'Dosya Türü Adı',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="name"
              className="mb-0"
              rules={[
                { required: true, message: 'Lütfen dosya türü adı giriniz.' }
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
        {fileClassItems && (
          <Table
            bordered
            columns={columns}
            dataSource={fileClassItems}
            rowKey="_id"
            pagination={false}
            loading={fileClassStatus === 'loading'}
            locale={{
              emptyText:
                fileClassStatus === 'failed'
                  ? `${fileClassError}: Veri Çekme İşlemi Başarısız`
                  : 'Veri Bulunamadı'
            }}
          />
        )}
      </Form>
      {fileClassStatus !== 'failed' && (
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsAddModalVisible(true)}
        >
          Ekle
        </Button>
      )}
      <FileClassAddModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
