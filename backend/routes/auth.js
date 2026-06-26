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
    const { username, password } = req.body
    const user = await User.findOne({ username })

    if (!user) {
      return res.status(404).json({ error: 'Kullanıcı bulunamadı' })
    }

    const storedPassword = user.password || ''
    let validPassword = false

    if (storedPassword.startsWith('$2')) {
      validPassword = await bcrypt.compare(password, storedPassword)
    } else {
      validPassword = password === storedPassword
      if (validPassword) {
        const salt = await bcrypt.genSalt(10)
        user.password = await bcrypt.hash(password, salt)
        await user.save()
      }
    }

    if (!validPassword) {
      return res.status(403).json({ error: 'Parola doğru değil.' })
    }

    return res.status(200).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      name: user.name,
      surname: user.surname,
      roleId: user.roleId
    })
  } catch (error) {
    console.error('Login error:', error)
    return res.status(500).json({ error: 'Sunucu hatası' })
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
