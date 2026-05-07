const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
const app = express()
dotenv.config()
const port = process.env.PORT || 3000
const logger = require('morgan')

//* routes
const applicationFileRoute = require('./routes/application-files.js')
const authRoute = require('./routes/auth.js')
const fileClassRoute = require('./routes/file-classes.js')
const formRecordRoute = require('./routes/form-records.js')
const roleRoute = require('./routes/roles.js')
const savedFormRoute = require('./routes/saved-forms.js')
const stakeholderRoute = require('./routes/stakeholders.js')
const userRoute = require('./routes/users.js')
const formRecordMasterRoute = require('./routes/form-record-masters.js')
const definedDonationRoute = require('./routes/defined-donations.js')
const morgan = require('morgan')

async function connect() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to mongoDB successfully')
  } catch (error) {
    throw error
  }
}

//* middlewares
app.use(logger('dev'))
app.use(express.json()) //* JSON gövdeki istekleri işlemek için gerekli.
app.use(cors())

app.use('/api/application-files', applicationFileRoute)
app.use('/api/auth', authRoute)
app.use('/api/file-classes', fileClassRoute)
app.use('/api/form-records', formRecordRoute)
app.use('/api/roles', roleRoute)
app.use('/api/saved-forms', savedFormRoute)
app.use('/api/stakeholders', stakeholderRoute)
app.use('/api/users', userRoute)
app.use('/api/form-record-masters', formRecordMasterRoute)
app.use('/api/defined-donations', definedDonationRoute)

app.listen(port, () => {
  connect()
  console.log(`Example app listening on port: ${port}`)
})
