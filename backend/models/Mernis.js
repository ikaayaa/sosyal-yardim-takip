const mongoose = require('mongoose')

const MernisSchema = mongoose.Schema({
  name: { type: String, required: true },
  surname: { type: String, required: true },
  nationalIdNumber: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  province: { type: String, required: true },
  district: { type: String, required: true },
  street: { type: String, required: true },
  buildingNumber: { type: String, required: true },
  homeNo: { type: String, required: true },
  birthDate: { type: String, required: true }
})

const Mernis = mongoose.model('mernis', MernisSchema)
module.export = Mernis
