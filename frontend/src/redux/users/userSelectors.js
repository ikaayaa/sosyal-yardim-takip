const getUser = (state) => state.user.userItems
const selectUserStatus = (state) => state.user.status
const selectUserError = (state) => state.user.error

export { getUser, selectUserStatus, selectUserError }
