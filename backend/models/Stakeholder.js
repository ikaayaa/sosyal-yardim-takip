const mongoose = require('mongoose')
const validator = require('validator')

//! tarih doğrulama fonksiyonu
const validateDate = (date) => {
  if (!date) {
    return false, 'tarih girmelisiniz'
  }
  return !isNaN(Date.parse(date)) //* Geçerli bir tarih olup olmadığını sorgulama
}

//! 18 Yaş kontrolü
const isAdult = (date) => {
  const today = new Date()
  const birthDate = new Date(date)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDifference = today.getDate() - birthDate.getMonth()
  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--
  }
  return age >= 18
}

const StakeholderSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'İsim girilmesi zorunludur.'],
      validate: {
        validator: function (value) {
          return (
            validator.isAlpha(value, 'tr-TR', { ignore: ' -' }) &&
            validator.isLength(value, { min: 2, max: 35 })
          )
        },
        message: (props) => `${props.value} geçersiz isim!`
      }
    },
    surname: {
      type: String,
      required: [true, 'Soyisim girilmesi zorunludur.'],
      validate: {
        validator: function (value) {
          if (value.length > 46) {
            return false, 'Soyisim 46 karakterden kısa olmalı'
          }
          const regex = /\d/
          if (regex.test(value)) {
            return false, 'Soyisim rakam içeremez'
          }
          return true
        },
        message: (props) => `${props.value} geçersiz soyisim!`
      }
    },
    nationalIdNumber: {
      type: String,
      required: [true, 'TC Kimlik Numarası girilmesi zorunludur.'],
      validate: {
        validator: function (value) {
          return /^\d{11}$/.test(value)
        },
        message: (props) =>
          `${props.value} geçerli bir TCKN numarası değildir. 11 rakam içermelidir.`
      }
    },
    phoneNumber: {
      type: String,
      required: [true, 'Telefon Numarası girilmesi zorunludur.'],
      validate: {
        validator: function (value) {
          return /^\d{10}$/.test(value)
        },
        message: (props) =>
          `${props.value} Telefon numarası başında 0 olmadan 10 karakter olarak girilmelidir.`
      }
    },
    fileTrackingNumberId: { type: Number, required: false },
    applicationDate: {
      type: Date,
      required: [false, 'Başvuru tarihi girilmesi zorunludur.'],
      validate: {
        validator: function (date) {
          return validateDate(date)
        },
        message: (props) => `${props.value} Geçerli bir tarih giriniz.`
      }
    },
    province: { type: String, required: false }, //il
    district: { type: String, required: false }, //ilçe
    neigbourhood: { type: String, required: false }, //Mahalle
    street: { type: String, required: false }, //Cadde Sokak
    apartmentNumber: { type: String, required: false }, //Apartman/Daire No
    householdIncome: { type: Number, required: false },
    description: { type: String, required: false },
    birthDate: { type: Date, required: false },
    bornCity: { type: String, required: false }
  },
  { timestamps: true }
)

const Stakeholder = mongoose.model('stakeholders', StakeholderSchema)
module.exports = Stakeholder
