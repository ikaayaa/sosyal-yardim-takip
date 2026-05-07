const mongoose = require('mongoose')

const SavedFormSchema = mongoose.Schema({
  stakeholderId: { type: mongoose.Schema.Types.ObjectId, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, required: false },
  selectedFormRecordItems: [],
  totalScore: { type: Number, required: true }
})

const SavedForm = mongoose.model('saved-forms', SavedFormSchema)
module.exports = SavedForm

//* Kaydedilmiş paydaş tespit durumları
