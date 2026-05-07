const express = require('express')
const router = express.Router()
const FormRecord = require('../models/FormRecord.js')

//! Get All Form Records - Bütün kayıtlı formları getirmek için
router.get('/get-all', async (req, res) => {
  try {
    const formRecord = await FormRecord.find()
    res.status(200).json(formRecord)
  } catch (error) {
    res.status(500).json(error)
  }
})

//* Get A Null - Sadece Master Adı Getirmesi
router.get('/get-null', async (req, res) => {
  try {
    const nullMasterIds = await FormRecord.find({ masterId: null })
    res.json(nullMasterIds)
  } catch (error) {
    res.status(500).send(error.message)
  }
})

//! Add Form Records - Yeni bir form kaydetmek için
router.post('/add', async (req, res) => {
  try {
    const newFormRecord = new FormRecord(req.body)
    await newFormRecord.save()
    res.status(200).json('Yeni form türü eklendi.')
  } catch (error) {
    res.status(500).json({
      error: 'Form Türü eklenirken hata oldu',
      details: error.message
    })
  }
})

//! Update Form Record - Kayıtlı Formu güncellemek için
router.put('/update', async (req, res) => {
  try {
    const updateFormRecord = await FormRecord.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (updateFormRecord) {
      res.status(200).json('Form bilgileri güncellendi.')
    } else {
      res.status(400).json('Form türü bulunamadı')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Form türü güncellenirken bir hata oldu.',
      details: error.message
    })
  }
})

//! Delete Form Record - Kayıtlı formun silinmesi için
router.delete('/delete', async (req, res) => {
  const { _id } = req.body
  if (!_id) {
    return res.status(400).json({ message: '_id is required' })
  }
  try {
    const deletedFormRecord = await FormRecord.findByIdAndDelete({
      _id: req.body._id
    })
    if (deletedFormRecord) {
      res.status(200).json('Form silindi.')
    } else {
      res.status(404).json('Form Türü bulunamadı.')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Form türü silinirken bir hata oldu.',
      details: error.message
    })
  }
})
module.exports = router
