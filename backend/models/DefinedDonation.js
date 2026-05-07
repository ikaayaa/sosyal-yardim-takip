const mongoose = require('mongoose')

const DefinedDonationFileSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    minScore: { type: Number, required: true },
    maxScore: { type: Number, required: true }
  },
  { timeStamps: true }
)

const DefinedDonation = mongoose.model(
  'defined-donations',
  DefinedDonationFileSchema
)
module.exports = DefinedDonation

//* Tanımlanan Yardım Destek - Ayni, Nakdi- Puana göre tanımlanan yardım.
