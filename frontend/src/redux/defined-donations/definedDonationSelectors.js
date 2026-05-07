const getDefinedDonation = (state) => state.definedDonation.definedDonationItems
const selectDefinedDonationStatus = (state) => state.definedDonation.status
const selectDefinedDonationError = (state) => state.definedDonation.error

export {
  getDefinedDonation,
  selectDefinedDonationStatus,
  selectDefinedDonationError
}
