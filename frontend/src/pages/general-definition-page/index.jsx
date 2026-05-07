import { Tabs } from 'antd'
import FileClassTable from './FileClassTable'
import FormRecordTable from './FormRecordTable'
import FormRecordMasterTable from './FormRecordMasterTable'
import DefinedDonationTable from './DefinedDonationTable'

const items = [
  {
    key: '1',
    label: 'Dosya Türü',
    children: <FileClassTable />
  },
  {
    key: '2',
    label: 'Form Kategori Ayarları',
    children: <FormRecordTable />
  },
  {
    key: '3',
    label: 'Form Üst Kategori Ayarları',
    children: <FormRecordMasterTable />
  },
  {
    key: '4',
    label: 'Puana Göre Yardım Tanımı Ayarları',
    children: <DefinedDonationTable />
  }
]
export default function GeneralDefinition() {
  return (
    <div className="page-side">
      <h1 className="h1-style">Genel Ayarlar Sayfası</h1>
      <hr className="border-[1.5px]" />
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  )
}
