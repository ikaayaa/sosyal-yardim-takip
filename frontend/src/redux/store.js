import { configureStore } from '@reduxjs/toolkit'
import stakeholderSlice from './stakeholders/stakeholderSlice'
import fileClassSlice from './file-classes/fileClassSlice'
import formRecordSlice from './form-records/formRecordSlice'
import userSlice from './users/userSlice'
import formRecordMasterSlice from './form-record-masters/formRecordMasterSlice'
import roleSlice from './roles/roleSlice'
import savedFormSlice from './saved-forms/savedFormSlice'
import definedDonationSlice from './defined-donations/definedDonationSlice'

const store = configureStore({
  reducer: {
    stakeholder: stakeholderSlice,
    fileClass: fileClassSlice,
    formRecord: formRecordSlice,
    user: userSlice,
    formRecordCategory: formRecordMasterSlice,
    role: roleSlice,
    formRecordMaster: formRecordMasterSlice,
    savedForm: savedFormSlice,
    definedDonation: definedDonationSlice
  }
})

export default store
