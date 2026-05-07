const express = require('express')
const router = express.Router()
const SavedForm = require('../models/SavedForm.js')
const FormRecord = require('../models/FormRecord.js')

//! Get All Saved Forms - Bütün kayıtlı formları getirmek için
router.get('/get-all-saved-forms', async (req, res) => {
  try {
    const savedForms = await SavedForm.find()
    res.status(200).json(savedForms)
  } catch (error) {
    res.status(500).json(error)
  }
})
router.get('/get-by-stakeholder-id/:stakeholderId', async (req, res) => {
  try {
    const savedForms = await SavedForm.find({
      stakeholderId: req.params.stakeholderId
    })
    res.status(200).json(savedForms)
  } catch (error) {
    res.status(500).json(error)
  }
})

//! add
router.post('/add', async (req, res) => {
  try {
    const { stakeholderId, userId, selectedFormRecordItems } = req.body

    //* FormRecord nesnelerini bul
    const formRecords = await FormRecord.find({
      _id: { $in: selectedFormRecordItems }
    })

    //* totalScore'u hesapla
    const totalScore = formRecords.reduce(
      (total, formRecord) => total + formRecord['score'],
      0
    )
    console.log(totalScore)

    //* Yeni bir SavedForm nesnesi oluşturmak için
    const savedForm = new SavedForm({
      stakeholderId,
      userId,
      selectedFormRecordItems: formRecords.map((record) => record._id),
      totalScore
    })

    //* SavedForm nesnesini kaydet
    await savedForm.save()
    res.status(200).json(savedForm)
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: 'Bir hata oluştu.' })
  }
})

//! Update Saved Form - Yeni Bir Form eklemek için
router.put('/saved-forms/:savedFormId/form-records', async (req, res) => {
  try {
    const savedFormId = req.params.savedFormId
    const formRecordId = req.body.formRecordId
    // Form record nesnesini bul
    const FormRecord = await FormRecord.findById(formRecordId)
    if (!formRecord) {
      return res.status(404).json({ error: 'Form Record bulunamadı.' })
    }

    //* Saved form nesnesibi bul ve selectformrecordItems dizisinde FromRecord _id'sini ekle
    const savedForm = await SavedForm.fintByIdAndUpdate(
      savedFormId,
      { $push: { selectedFormRecordItems: formRecord._id } },
      { new: true }
    )
    if (!savedForm) {
      return res.status(404).json({ error: 'SavedForm bulunamadı.' })
    }

    //* Total Score Hesapla
    const totalScore = savedForm.selectedFormRecordItems.reduce(
      (total, formRecordId) => {
        const formRecord = savedForm.selectedFormRecordItems.find(
          (record) => record._id.toString() === formRecordId.toString()
        )
        return total + (formRecord ? formRecord.score || 0 : 0)
      },
      0
    )

    //* SavedForm nesnesini güncelle
    savedForm.totalScore = totalScore
    await savedForm.save()
    res.status(200).json(savedForm)
  } catch (error) {
    console.log(error)
    res.status(500).json({ error: 'Bir hata oluştu.' })
  }
})

//! Update Saved Form - Varolan formu güncellemek için
router.put('/update-saved-form', async (req, res) => {
  try {
    await SavedForm.findOneAndUpdate({ _id: req.body.savedFormId }, req.body)
    req.status(200).json('Form güncellendi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Delete Saved Form - Varolan formu silmek için
router.delete('/delete-saved-form', async (req, res) => {
  try {
    await SavedForm.findOneAndDelete({ _id: req.body.savedFormId }, req.body)
    req.status(200).json('Form silimdi')
  } catch (error) {
    res.status(500).json(error)
  }
})

module.exports = router
