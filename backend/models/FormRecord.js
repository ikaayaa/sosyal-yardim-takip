const mongoose = require('mongoose')

const FormRecordSchema = mongoose.Schema(
  {
    masterId: { type: mongoose.Schema.Types.ObjectId, required: false },
    name: { type: String, required: true },
    score: { type: Number, required: false },
    description: { type: String, required: false }
  },
  { timeStamps: true }
)

const FormRecord = mongoose.model('form-records', FormRecordSchema)
module.exports = FormRecord

//* Form Kategori Ayarları
//* Yetim/Öksüz Durumu - Yetim, Yetim/Öksüz Durumu - Öksüz, Mal Varlığı - Ev Sahibi, Mal Varlığı - Araba Sahibi vb.
