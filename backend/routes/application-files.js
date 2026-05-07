const express = require('express')
const router = express.Router()
const ApplicationFile = require('../models/ApplicationFile')

//! Get All Application File - Başvuru dosyalarının tamamının getirilmesi için
router.get('/get-all-application-files', async (req, res) => {
  try {
    const applicationFile = await ApplicationFile.find()
    res.status(200).json(applicationFile)
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Add Application File - Başvuru dosyası eklemek için
router.get('/add-application-file', async (req, res) => {
  try {
    const newApplicationFile = new ApplicationFile(req.body)
    await newApplicationFile.save()
    res.status(200).json('Yeni Yardım Dosyası ekledi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Update Application File - varolan başvuru dosyasını güncellemek için
router.put('/update-application-file', async (req, res) => {
  try {
    await ApplicationFile.finfOneAndUpdate(
      { _id: req.body.applicationFileId },
      req.body
    )
    req.status(200).json('Yardım Dosyası bilgileri Güncellendi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Delete Application File - Varolan başvuru dosyasının silmek için
router.delete('/delete-application-file', async (req, res) => {
  try {
    await ApplicationFile.finfOneAndDelete(
      { _id: req.body.applicationFileId },
      req.body
    )
    req.status(200).json('Yardım dosyası silindi.')
  } catch (error) {
    req.status(500).json(error)
  }
})

module.exports = router
