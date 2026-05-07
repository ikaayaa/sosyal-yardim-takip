const mongoose = require('mongoose')

const RoleSchema = mongoose.Schema(
  {
    name: { type: String, required: true }
  },
  {
    timestamps: true
  }
)

const Role = mongoose.model('roles', RoleSchema)

module.exports = Role

//* Kullanıcı Rol Ayarları
//* Admin, user vb.
