const express = require('express')
const router = express.Router()
const FormRecordMaster = require('../models/FormRecordMaster.js')

//! Get All Form Records - Bütün kayıtlı formları getirmek için
router.get('/get-all', async (req, res) => {
  try {
    const formRecordMaster = await FormRecordMaster.find()

    res.status(200).json(formRecordMaster)
  } catch (error) {
    res.status(500).json(error)
  }
})
//! Add Form Records - Yeni bir form kaydetmek için
router.post('/add', async (req, res) => {
  try {
    const newformRecordMaster = new FormRecordMaster(req.body)
    await newformRecordMaster.save()
    res.status(200).json('Yeni ana kategori eklendi.')
  } catch (error) {
    res.status(500).json({
      error: 'Ana kategori eklenirken hata oldu',
      details: error.message
    })
  }
})

//! Update Form Record - Kayıtlı Formu güncellemek için
router.put('/update', async (req, res) => {
  try {
    const updateformRecordMaster = await FormRecordMaster.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (updateformRecordMaster) {
      res.status(200).json('Ana kategori bilgileri güncellendi.')
    } else {
      res.status(400).json('Ana kategori türü bulunamadı')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Ana kategori türü güncellenirken bir hata oldu.',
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
    const deletedFormRecordMaster = await FormRecordMaster.findByIdAndDelete({
      _id: req.body._id
    })
    if (deletedFormRecordMaster) {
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
