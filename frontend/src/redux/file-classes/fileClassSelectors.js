const getFileClass = (state) => state.fileClass.fileClassItems
const selectFileClassStatus = (state) => state.fileClass.status
const selectFileClassError = (state) => state.fileClass.error

export { getFileClass, selectFileClassStatus, selectFileClassError }
