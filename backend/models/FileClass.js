const mongoose = require('mongoose')

const FileClassSchema = mongoose.Schema(
  {
    name: { type: String, required: true }
  },
  {
    timestamps: true
  }
)

const FileClass = mongoose.model('file-classes', FileClassSchema)
module.exports = FileClass

//* Dosya Türü
//* - Nakdi
//* - Ayni
//* - Soba Türü
