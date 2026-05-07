import { Button, Form, Input, Modal, Select, Spin, Table } from 'antd'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  getUser,
  selectUserError,
  selectUserStatus
} from '@/redux/users/userSelectors'
import { deleteUser, getUsers, updateUser } from '@/redux/users/userSlice'
import AddUserModal from './AddUserModal'
import { getRole } from '@/redux/roles/roleSelectors'

export default function UserTable() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [editingRow, setEditingRow] = useState({})
  const [editForm] = Form.useForm()
  const dispatch = useDispatch()
  const userItems = useSelector(getUser)
  const userStatus = useSelector(selectUserStatus)
  const userError = useSelector(selectUserError)
  const { confirm } = Modal
  const userRoleOptions = useSelector(getRole).map((item) => ({
    label: item.name,
    value: item._id
  }))

  //* get-all users
  useEffect(() => {
    if (userStatus === 'idle') {
      dispatch(getUsers())
    }
  }, [userStatus, dispatch])

  //* Update - Güncelleme
  const onFinishUpdate = (values) => {
    dispatch(updateUser({ ...editingRow, ...values }))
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
        dispatch(deleteUser(_id))
      },
      onCancel() {
        console.log('Silme işlemi iptal edildi.')
      }
    })
  }

  //* Tablonun kolonları
  const columns = [
    {
      title: 'Adı Soyadı',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <>
              <Form.Item
                name="name"
                className="mb-0"
                rules={[{ required: true, message: 'Lütfen adını giriniz.' }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name="surname"
                className="mb-0"
                rules={[
                  { required: true, message: 'Lütfen soyadını giriniz.' }
                ]}
              >
                <Input />
              </Form.Item>
            </>
          )
        } else {
          return (
            <p>
              {record.name} {record.surname}
            </p>
          )
        }
      }
    },
    {
      title: 'Kullanıcı Adı',
      dataIndex: 'username',
      key: 'username',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="username"
              className="mb-0"
              rules={[
                { required: true, message: 'Lütfen kullanıcı adını giriniz.' }
              ]}
            >
              <Input />
            </Form.Item>
          )
        } else {
          return <p>{record.username}</p>
        }
      }
    },
    {
      title: 'E-Mail',
      dataIndex: 'email',
      key: 'email',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="email"
              className="mb-0"
              rules={[
                { required: true, message: 'Lütfen email adresini giriniz.' }
              ]}
            >
              <Input />
            </Form.Item>
          )
        } else {
          return <p>{record.email}</p>
        }
      }
    },
    {
      title: 'Rolü',
      dataIndex: 'roleId',
      key: 'roleId',
      render: (_, record) => {
        if (record._id === editingRow?._id) {
          return (
            <Form.Item
              name="roleId"
              className="mb-0"
              rules={[{ required: true, message: 'Lütfen Role Id giriniz.' }]}
            >
              <Select options={userRoleOptions} />
            </Form.Item>
          )
        } else {
          const roleName = userRoleOptions.find(
            (item) => item.value === record.roleId
          )?.label
          return <p>{roleName}</p>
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
                      name: record.name,
                      surname: record.surname,
                      email: record.email,
                      username: record.username,
                      password: record.password,
                      roleId: record.roleId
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
          dataSource={userItems}
          rowKey="_id"
          loading={userStatus === 'loading'}
          locale={{
            emptyText:
              userStatus === 'failed'
                ? `${userError}: Veri Çekme İşlemi Başarısız`
                : 'Veri Bulunamadı'
          }}
        />
      </Form>
      {userStatus !== 'failed' && (
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsAddModalVisible(true)}
        >
          Ekle
        </Button>
      )}
      <AddUserModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
