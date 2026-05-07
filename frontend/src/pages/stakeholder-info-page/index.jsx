import { Button, Table, message, Tag, Input, Form, Modal } from 'antd'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AiOutlineFileAdd } from 'react-icons/ai'
import ReliefForm from './ReliefForm'
import { format } from 'date-fns'
import { AiOutlineForm } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import {
  updateStakeholder,
  getStakeholders,
  getStakeholderById
} from '@/redux/stakeholders/stakeholderSlice'
import { useForm } from 'antd/es/form/Form'
import DescriptionsArea from './DescriptionsArea'
import { getStakeholder } from '@/redux/stakeholders/stakeholdersSelectors'
import { getFormRecord } from '@/redux/form-records/formRecordSelectors'
import { getSavedFormsById } from '@/redux/saved-forms/savedFormSlice'
import { getSavedForm } from '@/redux/saved-forms/savedFormSelectors'

export default function StakeholderInfoPage() {
  const [isAddModalVisible, setIsAddModalVisible] = useState(false)
  const [isEditModalVisible, setIsEditModalVisible] = useState(false)
  const stakeholderItems = useSelector(getStakeholder)
  const formRecordItems = useSelector(getFormRecord)
  const savedFormItems = useSelector(getSavedForm)
  const [stakeholderInfo, setStakeholderInfo] = useState([])
  const { id } = useParams()
  const [form] = useForm()
  const dispatch = useDispatch()

  useEffect(() => {
    if (id) {
      dispatch(getStakeholderById(id))
    }
    dispatch(getSavedFormsById(id))
  }, [dispatch, id])

  const formattedBirthDate = stakeholderItems.birthDate
    ? format(new Date(stakeholderItems.birthDate), 'dd.MM.yyyy')
    : 'Geçersiz tarih'

  const handleEditOk = async () => {
    try {
      const values = await form.validateFields()
      const updatedStakeholder = { _id: stakeholderItems._id, ...values }
      console.log('Güncellenecek veriler:', updatedStakeholder)
      const response = await dispatch(
        updateStakeholder(updatedStakeholder)
      ).unwrap()
      console.log('Sunucu yanıtı:', response)
      if (response) {
        console.log('Başarılı güncelleme')
        message.success('Bilgiler güncellendi')
        setIsEditModalVisible(false)
        setStakeholderInfo(updatedStakeholder)
        dispatch(getStakeholders()) // Güncellenen verileri almak için
      } else {
        console.log('Hata durumu')
        message.error('Güncelleme başarısız oldu')
      }
    } catch (error) {
      console.log('Hata yakalandı:', error)
      message.error('Birşeyler ters gitti!!')
    }
  }

  //!
  const selectedFormRecordOptions = useSelector(getFormRecord).map((item) => ({
    label: item.name,
    value: item._id
  }))
  //!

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
  return (
    <div className="page-side">
      <h1 className="underline underline-offset-8 text-2xl mb-10">
        Paydaş Bilgi Ekranı
      </h1>
      {/* Paydaş Kişisel Bilgiler */}
      <div>
        <div className="flex justify-between">
          <div className="text-3xl font-semibold mb-5">
            {stakeholderItems.name} {stakeholderItems.surname}
          </div>
          <Button
            onClick={() => setIsEditModalVisible(true)}
            className="text-3xl items-center justify-center"
          >
            <AiOutlineForm />
          </Button>
        </div>

        <div className="flex space-x-5">
          <div className="w-1/2 flex flex-col bg-[#bfbfbf]/50 p-3 gap-y-2 rounded-md">
            <h2 className="underline underline-offset-4 mb-5 text-lg font-semibold">
              KİŞİSEL BİLGİLER
            </h2>
            <span>DOĞUM YERİ: {stakeholderItems.bornCity} </span>
            <span>DOĞUM TARİHİ: {formattedBirthDate} </span>
            <span>TC KİMLİK NUMARASI: {stakeholderItems.nationalIdNumber}</span>
            <span>TELEFON NUMARASI: {stakeholderItems.phoneNumber}</span>
            <span>HANE GELİRİ: </span>
          </div>
          <div className="w-1/2 flex flex-col bg-[#bfbfbf]/50 p-3 gap-y-2 rounded-md">
            <h2 className="underline underline-offset-4 mb-5 text-lg font-semibold">
              GENEL BİLGİLER
            </h2>
            <span>MAHALLE ADI: {stakeholderItems.district} </span>
            <span>CADDE/SOKAK ADI: {stakeholderItems.street} </span>
            <span>
              BİNA/DAİRE NO: {stakeholderItems.homeNumber} {'/'}
              {stakeholderItems.buildingNumber}
            </span>
            <span>BİNA ADI: {stakeholderItems.buildingName} </span>
          </div>
        </div>
      </div>
      {/* Yardım Bilgileri */}
      <div>
        <h2 className="underline underline-offset-4 mb-5">Tespit Durumu</h2>
        <div>
          <Button
            className="text-3xl border-none flex justify-center mb-5 items-center"
            onClick={() => setIsAddModalVisible(true)}
          >
            <AiOutlineFileAdd />
          </Button>
          <Table columns={columns} dataSource={savedFormItems} />
          <ReliefForm
            isAddModalVisible={isAddModalVisible}
            setIsAddModalVisible={setIsAddModalVisible}
          />
        </div>
      </div>
      <Modal
        title="Paydaş Bilgilerini Düzenle"
        open={isEditModalVisible}
        onOk={handleEditOk}
        onCancel={() => {
          setIsEditModalVisible(false)
        }}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            name: stakeholderItems.name,
            surname: stakeholderItems.surname,
            bornCity: stakeholderItems.bornCity,
            birthDate: formattedBirthDate,
            nationalIdNumber: stakeholderItems.nationalIdNumber,
            phoneNumber: stakeholderItems.phoneNumber,
            district: stakeholderItems.district,
            street: stakeholderItems.street,
            homeNumber: stakeholderItems.homeNumber,
            buildingNumber: stakeholderItems.buildingNumber,
            buildingName: stakeholderItems.buildingName
          }}
        >
          <Form.Item
            label="Ad"
            name="name"
            rules={[{ required: true, message: 'Lütfen adınızı girin!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Soyad"
            name="surname"
            rules={[{ required: true, message: 'Lütfen soyadınızı girin!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Doğum Yeri"
            name="bornCity"
            rules={[
              { required: true, message: 'Lütfen doğum yerinizi girin!' }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Doğum Tarihi"
            name="birthDate"
            rules={[
              { required: true, message: 'Lütfen doğum tarihinizi girin!' }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="TC Kimlik Numarası"
            name="nationalIdNumber"
            rules={[
              {
                required: false,
                message: 'Lütfen TC kimlik numaranızı girin!'
              }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Telefon Numarası"
            name="phoneNumber"
            rules={[
              { required: false, message: 'Lütfen telefon numaranızı girin!' }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Mahalle Adı"
            name="district"
            rules={[
              { required: false, message: 'Lütfen mahalle adınızı girin!' }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Cadde/Sokak Adı"
            name="street"
            rules={[
              {
                required: false,
                message: 'Lütfen cadde/sokak adınızı girin!'
              }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Bina/Daire No"
            name="homeNumber"
            rules={[
              {
                required: false,
                message: 'Lütfen bina/daire numaranızı girin!'
              }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Bina Numarası"
            name="buildingNumber"
            rules={[
              { required: false, message: 'Lütfen bina numaranızı girin!' }
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Bina Adı"
            name="buildingName"
            rules={[{ required: false, message: 'Lütfen bina adınızı girin!' }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <DescriptionsArea />
    </div>
  )
}
