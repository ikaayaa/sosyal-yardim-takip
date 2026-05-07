const getFormRecord = (state) => state.formRecord.formRecordItems
const selectFormRecordStatus = (state) => state.formRecord.status
const selectFormRecordError = (state) => state.formRecord.error

export { getFormRecord, selectFormRecordError, selectFormRecordStatus }
