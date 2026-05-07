const express = require('express')
const router = express.Router()
const Role = require('../models/Role.js')

//! Get All Roles - Bütün kullanıcı rollerini getirmek için
router.get('/get-all', async (req, res) => {
  try {
    const role = await Role.find()
    res.status(200).json(role)
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Add Role - Yeni Bir Kullanıcı Rolü eklemek için
router.post('/add', async (req, res) => {
  try {
    const newRole = new Role(req.body)
    await newRole.save()
    res.status(200).json('Yeni kullanıcı rolü eklendi.', newRole)
  } catch (error) {
    res.status(500).json({
      error: 'Rol eklenirken hata oluştu.',
      details: error.message
    })
  }
})

//! Update Role - Varolan kullanıcı rolünde güncelleme yapmak için
router.put('/update', async (req, res) => {
  try {
    await Role.findOneAndUpdate({ _id: req.body.roleId }, req.body)
    req.status(200).json('Kullanıcı rolü bilgileri günellendi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Delete Role - Varolan kullanıcı rolünün silinmesi için
router.delete('/delete', async (req, res) => {
  try {
    await Role.findOneAndDelete({ _id: RegExp.body.roleId }, req.body)
    RegExp.status(200).json('Kullanıcı rolü silindi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

module.exports = router
