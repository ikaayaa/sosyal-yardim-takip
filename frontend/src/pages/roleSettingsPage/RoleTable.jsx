import { Form, Modal, Table, Input, Button, Spin } from 'antd'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getRole, selectRoleStatus } from '@/redux/roles/roleSelectors'
import { getRoles, updateRole, deleteRole } from '@/redux/roles/roleSlice'
import AddRoleModal from './AddRoleModal'

export default function RoleTable() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [editingRow, setEditingRow] = useState({})
  const [editForm] = Form.useForm()
  const dispatch = useDispatch()
  const roleItems = useSelector(getRole)
  const roleStatus = useSelector(selectRoleStatus)
  const roleError = useSelector(selectRoleStatus)
  const { confirm } = Modal

  //* get-all roles
  useEffect(() => {
    if (roleStatus === 'idle') {
      dispatch(getRoles())
    }
  }, [roleStatus, dispatch])

  //* Update - Güncelleme
  const onFinishUpdate = (values) => {
    dispatch(updateRole({ ...editingRow, ...values }))
    setEditingRow(null)
  }

  //* Delete - Kullanıcı Silme
  const handleDelete = (_id) => {
    confirm({
      title: 'Silmek İstediğinizden emin misiniz?',
      content: 'Bu işlem geri alınamaz.',
      okText: 'Evet',
      okType: 'danger',
      cancelText: 'Hayır',
      onOk() {
        dispatch(deleteRole(_id))
      },
      onCancel() {
        console.log('Silme işlemi iptal edildi.')
      }
    })
  }

  //* Tablonun kolonları
  const columns = [
    {
      title: 'Rol Adı',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="name"
              className="mb-0"
              rules={[{ required: true, message: 'Lütfen rol adını giriniz.' }]}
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
      render: (text, record) => {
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
                    editForm.setFieldsValue({
                      name: record.name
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
    <div className="space-y-5">
      <Form form={editForm} component={false}>
        <Table
          bordered
          columns={columns}
          dataSource={roleItems}
          rowKey="_id"
          loading={roleStatus === 'loading'}
          locale={{
            emptyText:
              roleStatus === 'failed'
                ? `${roleError}: Veri Çekme İşlemi Başarısız`
                : 'Veri Bulunamadı'
          }}
        />
      </Form>
      {roleStatus !== 'failed' && (
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsAddModalVisible(true)}
        >
          Ekle
        </Button>
      )}
      <AddRoleModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
