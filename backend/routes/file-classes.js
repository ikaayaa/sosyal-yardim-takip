const express = require('express')
const router = express.Router()
const FileClass = require('../models/FileClass.js')

//* Get All File Class - Yardım Dosya Türlerinin tamamını getirir.
router.get('/get-all', async (req, res) => {
  try {
    const fileClass = await FileClass.find()
    res.status(200).json(fileClass)
  } catch (error) {
    res.status(500).json(error)
  }
})

//* Add File Class - Yardım Dosya Türü ekleme için
router.post('/add', async (req, res) => {
  try {
    const newFileClass = new FileClass(req.body)
    await newFileClass.save()
    res.status(200).json('Yeni dosya türü eklendi.')
  } catch (error) {
    res.status(500).json({
      error: 'Dosya türü eklenirken bir hata oldu.',
      details: error.message
    })
  }
})

//* Update File Class - varolan Dosya Türlerini güncellemek için
router.put('/update', async (req, res) => {
  try {
    const updatedFileClass = await FileClass.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (updatedFileClass) {
      res.status(200).json('Dosya türü güncellendi.')
    } else {
      res.status(400).json('Dosya türü bulunamadı')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Dosya türü güncellenirken bir hata oldu',
      details: error.message
    })
  }
})

//* Delete Application File - Varolan Dosya Türlerini silmek için
router.delete('/delete', async (req, res) => {
  const { _id } = req.body
  if (!_id) {
    return res.status(400).json({ message: '_id is required' })
  }
  try {
    const deletedFileClass = await FileClass.findByIdAndDelete({
      _id: req.body._id
    })
    if (deletedFileClass) {
      res.status(200).json('Dosya türü silindi.')
    } else {
      res.status(404).json('Dosya türü bulunamadı')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Dosya türü silinirken bir hata oldu.',
      details: error.message
    })
  }
})
module.exports = router
