const mongoose = require('mongoose')

const ApplicationFileSchema = mongoose.Schema(
  {
    fileTrackingNumber: { type: Number, required: false },
    fileClassId: { type: Number, required: false },
    fileNumber: { type: String, required: false },
    fileStatus: { type: Boolean, required: false },
    fileDate: { type: Date, required: false }
  },
  { timeStamps: true }
)

const ApplicationFile = mongoose.model(
  'application-files',
  ApplicationFileSchema
)
module.exports = ApplicationFile

//* Yardım Dosyası
