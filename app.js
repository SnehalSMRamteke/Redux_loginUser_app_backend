const express = require('express')
require('dotenv').config()

const connectDB = require('./config/db')
//const { testConnection } = require("./config/db")
//testConnection()
const userRoute = require('./routes/userRoutes')
//const doctorRoute = require('./routes/doctorRoutes')
//const appointmentRoute = require('./routes/appointmentRoutes')

const cors = require("cors")
const app = express()
const path = require('path')


app.use(cors())
app.use(express.json())

const port = process.env.PORT || 7000


app.use('/api/user' , userRoute)
//app.use('/api/doc', doctorRoute)
//app.use('/api/appoint', appointmentRoute)

app.use('/uploads', express.static(path.join(__dirname , 'uploads')))

app.get('/',(req,res)=> res.send("HELLO WORLD!"))

app.listen(port, () => {
    console.log(`👍 Server Running On http://localhost:${port}`)
})

