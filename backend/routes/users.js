const express = require('express')
const router = express.Router()
const User = require('../models/User.js')

//* Get All Users - Bütün kullanıcıları getirmek için
router.get('/get-all', async (req, res) => {
  try {
    const users = await User.find()
    res.status(200).json(users)
  } catch (error) {
    res.status(500).json(error)
  }
})

//* get a user - istenen kullanıcıyi getirmek için
router.get('/:userId', async (req, res) => {
  const userId = req.params.userId
  try {
    const user = await User.findById(userId)
    res.status(200).json(user)
  } catch (error) {
    res.status(500).json(error)
  }
})

//* Add User - Kullanıcı Ekleme
router.post('/add', async (req, res) => {
  try {
    const newUser = new User(req.body)
    await newUser.save()
    res.status(200).json('Kullanıcı eklendi')
  } catch (error) {
    res.status(500).json({
      error: 'Kullanıcı eklenirken bir hata oldu.',
      details: error.message
    })
  }
})

//* Update User - Kullanıcı verilerini güncelleme
router.put('/update', async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { _id: req.body._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (updatedUser) {
      res.status(200).json('Kullanıcı güncellendi.')
    } else {
      res.status(400).json('Kullanıcı bulunamadı')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Kullanıcı güncellenirken bir hata oldu.',
      details: error.message
    })
  }
})

//* Delete User - Kullanıcı silmek için
router.delete('/delete', async (req, res) => {
  const { _id } = req.body
  if (!_id) {
    return res.status(400).json('_id gerekli.')
  }
  try {
    const deletedUser = await User.findByIdAndDelete({
      _id: req.body._id
    })
    if (deletedUser) {
      res.status(200).json('Kullanıcı silindi.')
    } else {
      res.status(400).json('Kullanıcı bulunamadı.')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Kullanıcı silinirken bir hata oldu.',
      details: error.message
    })
  }
})
module.exports = router
