const mongoose = require('mongoose')

const UserSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    surname: { type: String, required: true },
    username: { type: String, required: true },
    roleId: { type: mongoose.Schema.Types.ObjectId, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
  },
  { timestamps: true }
)

const User = mongoose.model('users', UserSchema)
module.exports = User
