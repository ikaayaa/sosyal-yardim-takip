const express = require('express')
const router = express.Router()
const DefinedDonation = require('../models/ApplicationFile.js')

//! Get All Form Records - Bütün kayıtlı formları getirmek için
router.get('/get-all', async (req, res) => {
  try {
    const definedDonations = await DefinedDonation.find()
    res.status(200).json(definedDonations)
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Add Form Records - Yeni bir form kaydetmek için
router.post('/add', async (req, res) => {
  try {
    const newDefinedDonation = new DefinedDonation(req.body)
    await newDefinedDonation.save()
    res.status(200).json('Yeni puana göre yardım tanımı eklendi.')
  } catch (error) {
    res.status(500).json({
      error: 'Puana göre yardım tanımı eklenirken hata oldu',
      details: error.message
    })
  }
})

//! Update Form Record - Kayıtlı Formu güncellemek için
router.put('/update', async (req, res) => {
  try {
    const updateDefinedDonations = await DefinedDonation.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (updateDefinedDonations) {
      res.status(200).json('Puana göre yardım tanımı güncellendi.')
    } else {
      res.status(400).json('Puana göre yardım tanımı bulunamadı')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Puana göre yardım tanımı güncellenirken bir hata oldu.',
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
    const deletedDefinedDonation = await DefinedDonation.findByIdAndDelete({
      _id: req.body._id
    })
    if (deletedDefinedDonation) {
      res.status(200).json('Puana göre yardım tanımı silindi.')
    } else {
      res.status(404).json('Puana göre yardım tanımı bulunamadı.')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Puana göre yardım tanımı silinirken bir hata oldu.',
      details: error.message
    })
  }
})
module.exports = router
