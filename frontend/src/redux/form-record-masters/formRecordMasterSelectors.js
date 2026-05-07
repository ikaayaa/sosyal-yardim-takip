const getFormRecordMaster = (state) => {
  // console.log('state:', state)
  return state.formRecordMaster?.formRecordMasterItems
}
const selectFormRecordMasterStatus = (state) => state.formRecordMaster?.status
const selectFormRecordMasterError = (state) => state.formRecordMaster?.error

export {
  getFormRecordMaster,
  selectFormRecordMasterStatus,
  selectFormRecordMasterError
}
