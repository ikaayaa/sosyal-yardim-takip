import { Button } from 'antd'
import StakeholderTable from './StakeholderTable'
import { AiOutlineUserAdd } from 'react-icons/ai'
import { useState } from 'react'
import AddStakeholderModal from '../add-stakeholder-page/AddStakeholderModal'

export default function StakeholderPage() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)

  return (
    <div className="page-side">
      <div className="flex justify-between items-center">
        <h1 className="h1-style">Paydaş Bilgi Sayfası</h1>
        <Button onClick={() => setIsAddModalVisible(true)}>
          <AiOutlineUserAdd />
        </Button>
      </div>
      <hr className="border-[1.5px]" />
      <div>
        <StakeholderTable />
      </div>
      <AddStakeholderModal
        isAddModalVisible={isAddModalVisible}
        setIsAddModalVisible={setIsAddModalVisible}
      />
    </div>
  )
}
