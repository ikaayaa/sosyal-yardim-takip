import { Button, Checkbox, Form, Input, Modal, message } from 'antd'
import { useDispatch, useSelector } from 'react-redux'
import { getFormRecords } from '@/redux/form-records/formRecordSlice'
import { useCallback, useEffect, useMemo } from 'react'
import {
  getFormRecord,
  selectFormRecordStatus,
  selectFormRecordError
} from '@/redux/form-records/formRecordSelectors'
import { getFormRecordMaster } from '@/redux/form-record-masters/formRecordMasterSelectors'
import { getFormRecordMasters } from '@/redux/form-record-masters/formRecordMasterSlice'
import { useParams } from 'react-router-dom'
import { addSavedForm } from '@/redux/saved-forms/savedFormSlice'

export default function ReliefForm({
  isAddModalVisible,
  setIsAddModalVisible
}) {
  const [form] = Form.useForm()
  const dispatch = useDispatch()
  const formRecordStatus = useSelector(selectFormRecordStatus)
  const formRecordItems = useSelector(getFormRecord)
  const formRecordError = useSelector(selectFormRecordError)
  const formRecordMasterItems = useSelector(getFormRecordMaster)

  const { id } = useParams()
  const onFinishAdd = (values) => {
    console.log('values', values)
    const selectedFormRecordItems = Object.entries(values)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return value
        }
      })
      .filter((item) => item)
      .flat()

    const payload = {
      // userId: '',
      description: values.description,
      stakeholderId: id,
      selectedFormRecordItems
    }
    console.log('payload', payload.selectedFormRecordItems)
    console.log('stakeholderId', payload.stakeholderId)
    dispatch(addSavedForm(payload))
    message.success('Form başarıyla eklendi.')
    form.resetFields()
    setIsAddModalVisible(false)
  }

  useEffect(() => {
    dispatch(getFormRecordMasters())
  }, [dispatch])

  useEffect(() => {
    const response = async () => {
      if (formRecordStatus === 'idle') {
        await dispatch(getFormRecords())
      }
    }
    response()
  }, [formRecordStatus, dispatch])

  const groupedFormRecordItems = useMemo(
    () => Object.groupBy(formRecordItems, ({ masterId }) => masterId),
    [formRecordItems]
  )
  const getOptionsByMasterId = useCallback(
    (masterId) => {
      return Object.entries(groupedFormRecordItems[masterId]).map(
        ([key, item]) => ({
          label: item.name,
          value: item._id
        })
      )
    },
    [groupedFormRecordItems]
  )

  if (formRecordStatus === 'failed') {
    return <div>Error:{formRecordError}</div>
  }

  return (
    <Modal
      title="Yeni Tespit Formu"
      open={isAddModalVisible}
      onCancel={() => {
        setIsAddModalVisible(false)
      }}
      destroyOnClose
      footer={null}
    >
      <Form
        form={form}
        className="flex flex-col gap-y-2"
        layout="vertical"
        onFinish={onFinishAdd}
      >
        {Object.entries(groupedFormRecordItems).map(([key], index) => (
          <div key={index}>
            <h4 className="font-bold">
              {formRecordMasterItems.find((mi) => mi._id === key)?.name}
            </h4>

            <Form.Item name={key} key={key} className="m-0">
              <Checkbox.Group
                className="flex flex-col"
                options={getOptionsByMasterId(key)}
              />
            </Form.Item>
          </div>
        ))}
        <Form.Item name={'description'} className="m-0">
          <Input.TextArea rows={5} placeholder="Aciklama" />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Kaydet
        </Button>
      </Form>
    </Modal>
  )
}
