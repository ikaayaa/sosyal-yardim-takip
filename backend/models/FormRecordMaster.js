const mongoose = require('mongoose')

const FormRecordMasterSchema = mongoose.Schema(
  {
    name: { type: String, required: true }
  },
  { timeStamps: true }
)

const FormRecordMaster = mongoose.model(
  'form-record-masters',
  FormRecordMasterSchema
)
module.exports = FormRecordMaster

//* Form Üst Kategori Ayarları
//* Mal Varlığı, Yetim/Öksüz Durumu, Medeni Durumu vb.
