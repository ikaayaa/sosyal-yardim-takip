import { Table } from 'antd'
import { useSelector } from 'react-redux'
import { getFormRecord } from '@/redux/form-records/formRecordSelectors'

export default function DeterminationStatusTable() {
  const formRecordItems = useSelector(getFormRecord)
  const columns = [
    {
      title: 'Tespit Durumu',
      dataIndex: 'selectedFormRecordItems',
      key: 'selectedFormRecordItems',
      render: (_, record) => {
        return (
          <div className="flex flex-wrap gap-2">
            {record.selectedFormRecordItems.map((_id) => {
              const matchedRecordItem = formRecordItems.find(
                (item) => item._id === _id
              )
              return (
                <Tag key={_id}>
                  {matchedRecordItem ? matchedRecordItem.name : _id}
                </Tag>
              )
            })}
          </div>
        )
      }
    },
    {
      title: 'Toplam Puan',
      dataIndex: 'totalScore',
      key: 'totalScore',
      render: (_, record) => record.totalScore
    },
    {
      title: 'Aciklama',
      dataIndex: 'description',
      key: 'description',
      render: (_, record) => record.description
    },
    {
      title: 'Detay',
      dataIndex: '',
      key: 'details',
      render: (_, record) => <div>Detay</div>
    }
  ]

  return <Table columns={columns} dataSource={saveForms} />
}
