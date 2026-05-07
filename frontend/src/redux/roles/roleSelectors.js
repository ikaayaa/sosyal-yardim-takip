const getRole = (state) => state.role.roleItems
const selectRoleStatus = (state) => state.role.status
const selectRoleError = (state) => state.role.error

export { getRole, selectRoleStatus, selectRoleError }
