import { createSelector } from '@reduxjs/toolkit'

//* Basit selector: tüm stakeholder'ları seçer
const getStakeholder = (state) => state.stakeholder.stakeholderItems

// //* Memoize edilmiş selector: yalnızca aktif stakeholder'ları seçer
// const getActiveStakeholders = createSelector(
//   [getStakeholders],
//   (stakeholderItems) => stakeholderItems.filter((item) => item.isActive)
// )

// //* Memoize edilmiş selector: belirli bir role sahip aktif stakeholder'ları seçer
// const selectActiveStakeholdersByRole = createSelector(
//   [getActiveStakeholders, (state, role) => role],
//   (activeStakeholders, role) =>
//     activeStakeholders.filter((item) => item.role === role)
// )

const selectStakeholderStatus = (state) => state.stakeholder.status
const selectStakeholderError = (state) => state.stakeholder.error

export {
  // selectActiveStakeholdersByRole,
  // getActiveStakeholders,
  getStakeholder,
  selectStakeholderStatus,
  selectStakeholderError
}
