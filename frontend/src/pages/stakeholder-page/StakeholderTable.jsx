import { useRef, useState, useEffect } from 'react'
import { SearchOutlined } from '@ant-design/icons'
import { Button, Input, Modal, Space, Table } from 'antd'
import Highlighter from 'react-highlight-words'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  deleteStakeholder,
  getStakeholders
} from '@/redux/stakeholders/stakeholderSlice'
import {
  selectStakeholderStatus,
  selectStakeholderError,
  getStakeholder
} from '@/redux/stakeholders/stakeholdersSelectors'
import * as XLSX from 'xlsx'
import { format } from 'date-fns'
import { AiOutlineFileExcel } from 'react-icons/ai'

export default function StakeholderTable() {
  // const [editRow, setEditingRow] = useState({})
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const searchInput = useRef(null)
  const stakeholderStatus = useSelector(selectStakeholderStatus)
  const stakeholderError = useSelector(selectStakeholderError)
  const stakeholderItems = useSelector(getStakeholder)
  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm()
    setSearchText(selectedKeys[0])
    setSearchedColumn(dataIndex)
  }
  const { confirm } = Modal
  //* get-all users
  useEffect(() => {
    if (stakeholderStatus === 'idle') {
      dispatch(getStakeholders())
    }
  }, [stakeholderStatus, dispatch])

  //* Delete - Kullanıcı Silme
  const handleDelete = (_id) => {
    confirm({
      title: 'Silmek İstediğinizden emin misiniz?',
      content: 'Bu işlem geri alınamaz.',
      okText: 'Evet',
      okType: 'danger',
      cancelText: 'Hayır',
      onOk() {
        dispatch(deleteStakeholder(_id))
      },
      onCancel() {
        console.log('Silme işlemi iptal edildi.')
      }
    })
  }

  // excel olarak indirmek için
  const handleExport = () => {
    const data = stakeholderItems.map((item) => ({
      Adı: item.name,
      Soyadı: item.surname,
      TCKN: item.nationalIdNumber,
      'Doğum Tarihi': format(new Date(item.birthDate), 'dd/MM/yyyy'),
      district: item.district
    }))

    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Stakeholders')
    XLSX.writeFile(wb, 'stakeholders.xlsx')
  }

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }) => (
      <div
        style={{
          padding: 8
        }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{
            marginBottom: 8,
            display: 'block'
          }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
            icon={<SearchOutlined />}
            size="small"
            style={{
              width: 30
            }}
          />
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined
        style={{
          color: filtered ? '#1677ff' : undefined
        }}
      />
    ),
    onFilter: (value, record) =>
      record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100)
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{
            backgroundColor: '#ffc069',
            padding: 0
          }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ''}
        />
      ) : (
        text
      )
  })
  const columns = [
    {
      title: 'TCKN',
      dataIndex: 'nationalIdNumber',
      key: 'nationalIdNumber',
      width: '30%',
      ...getColumnSearchProps('nationalIdNumber'),
      sorter: (a, b) => a.nationalIdNumber.length - b.nationalIdNumber.length,
      sortDirections: ['descend', 'ascend']
    },
    {
      title: 'Adı',
      width: '30%',
      dataIndex: 'name',
      key: 'name',
      fixed: 'left',
      ...getColumnSearchProps('name'),
      sorter: (a, b) => a.name.length - b.name.length,
      sortDirections: ['descend', 'ascend']
    },
    {
      title: 'Soyadı',
      width: '20%',
      dataIndex: 'surname',
      key: 'surname',
      fixed: 'left',
      ...getColumnSearchProps('surname')
    },
    {
      title: 'Mahalle Adı',
      width: '20%',
      dataIndex: 'district',
      key: 'district',
      fixed: 'left',
      ...getColumnSearchProps('district')
    },
    {
      title: 'Yapılacak İşlem',
      dataIndex: 'action',
      key: 'action',
      fixed: 'right',
      render: (_, record) => {
        return (
          <div className="flex items-center justify-between">
            <Link to={`/stakeholders/${record._id}`}>Detay</Link>
            <Button type="text" onClick={() => handleDelete(record._id)}>
              Sil
            </Button>
          </div>
        )
      }
    }
  ]
  return (
    <div>
      {stakeholderStatus !== 'failed' && (
        <div className="justify-items-center items-center justify-center w-8 h-8">
          <Button onClick={handleExport} type="primary">
            <AiOutlineFileExcel className="w-6 h-6" />
          </Button>
        </div>
      )}
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={stakeholderItems}
        loading={stakeholderStatus === 'loading'}
        locale={{
          emptyText:
            stakeholderStatus === 'failed'
              ? `${stakeholderError}: Veri Çekme İşlemi Başarısız`
              : 'Veri Bulunamadı'
        }}
      />
    </div>
  )
}
