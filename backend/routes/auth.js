const User = require('../models/User.js')
const router = require('express').Router()
const bcrypt = require('bcrypt')

//* register
router.post('/register', async (req, res) => {
  try {
    const { password, name, surname, roleId, username, email } = req.body
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const newUser = new User({
      name,
      surname,
      username,
      roleId,
      email,
      password: hashedPassword
    })
    await newUser.save()
    res.status(200).json('Yeni Kullanıcı oluşturuldu.')
  } catch (error) {
    res.status(500).json(error)
  }
})

//* login
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username })
    if (!user) {
      return res.status(404).send({ error: 'Kullanıcı bulunamadı' })
    }
    const validPassword = await bcrypt.compare(req.body.password, user.password)
    if (!validPassword) {
      res.status(403).json('Parola doğru değil.')
    } else {
      res.status(200).json(user)
    }
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Update User - Varolan kullanıcıyı güncellemek için
router.put('/update-user', async (req, res) => {
  try {
    await User.findOneAndUpdate({ _id: req.body.userId }, req.body)
    req.status(200).json('Kullanıcı bilgileri günellendi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

//! Delete User - Varolan kullanıcıyı silmek için
router.delete('/delete-user', async (req, res) => {
  try {
    await User.findOneAndDelete({ _id: User.body.userId }, req.body)
    User.status(200).json('Kullanıcı silindi.')
  } catch (error) {
    res.status(500).json(error)
  }
})

module.exports = router
