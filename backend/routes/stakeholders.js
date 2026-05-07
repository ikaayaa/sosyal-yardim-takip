const Stakeholder = require('../models/Stakeholder.js')
const express = require('express')
const router = express.Router()

//* Get All Stakeholder - Paydaşların tamamını listelemek için
router.get('/get-all', async (req, res) => {
  try {
    const stakeholders = await Stakeholder.find()
    res.send(stakeholders)
  } catch (error) {
    res.status(500).json(error)
  }
})

//* Get a stakeholder - istenen paydaşı getirmek için
router.get('/:stakeholderId', async (req, res) => {
  const stakeholderId = req.params.stakeholderId
  try {
    const stakeholder = await Stakeholder.findById(stakeholderId)
    res.status(200).json(stakeholder)
  } catch (error) {
    res.status(500).json(error)
  }
})

//* Add Stakeholder - Paydaş eklemek için
// router.post('/add', async (req, res) => {
//   try {
//     const newStakeholder = new Stakeholder(req.body)
//     await newStakeholder.save()
//     res.status(200).json('Vatandaş bilgileri eklendi.')
//   } catch (error) {
//     res.status(500).json({
//       error: 'Paydaş eklenirken bir hata oldu.',
//       details: error.message
//     })
//   }
// })

router.post('/add', async (req, res) => {
  try {
    //* 11 rakam kontrolü için
    const { nationalIdNumber, ...otherData } = req.body
    if (!/^\d{11}$/.test(nationalIdNumber)) {
      return res.status(400).json({
        error: 'Geçersi TC Kimlik Numarası',
        details: 'TC Kimlik Numarası 11 rakadan oluşmalıdır.'
      })
    }
    //* nationalIdNumber'ın veritabanında zaten olup olmadığını kontrol için
    const existingStakeholder = await Stakeholder.findOne({ nationalIdNumber })
    if (existingStakeholder) {
      return res.status(400).json({
        error: 'TC Kimlik Numarası zaten kayıtlı',
        details: 'Bu TC Kimlik Numarası ile zaten bir paydaş kayıtlı.'
      })
    }
    const newStakeholder = new Stakeholder(req.body)
    await newStakeholder.save()
    res.status(200).json('Paydaş başarılı şekilde kaydedildi.')
  } catch (error) {
    res.status(500).json({
      error: 'Paydaş eklenirken bir hata oldu.',
      details: error.message
    })
  }
})

//* Update Stakeholder - Varolan paydaş bilgilerini güncellemek için
router.put('/update', async (req, res) => {
  try {
    const { _id, ...updatedFields } = req.body

    if (!_id) {
      return res.status(400).json({ error: 'Paydaş id gerekli' })
    }
    const updatedStakeholder = await Stakeholder.findOneAndUpdate(
      { _id },
      updatedFields,
      { new: true, runValidators: true }
    )
    if (updatedStakeholder) {
      res.status(200).json('Vatandaş bilgileri güncellendi.')
    } else {
      res.status(400).json('Paydaş bulunamadı.')
    }
  } catch (error) {
    res.status(500).json({ error: 'Sunucu hatası', details: error.message })
  }
})

//* Delete Stakeholder - Varolan paydaşı silmek için
router.delete('/delete', async (req, res) => {
  const { _id } = req.body
  if (!_id) {
    return res.status(400).json('_id bilgisi gereklidir.')
  }
  try {
    const deletedStakeholder = await Stakeholder.findOneAndDelete({
      _id: req.body._id
    })
    if (deletedStakeholder) {
      res.status(200).json('Paydaş silindi.')
    } else {
      res.status(400).json('Paydaş bulunamadı.')
    }
  } catch (error) {
    res.status(500).json({
      error: 'Paydaş silinirken bir hata oldu.',
      details: error.message
    })
  }
})

module.exports = router
