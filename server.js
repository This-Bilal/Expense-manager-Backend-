require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')
const connectDB = require('./config/db')
const userRoute = require('./route/userRoute')
const expenseRoute = require('./route/expenseRoute')
const notificationRoute = require('./route/notificationRoute')
const app = express()
const PORT = process.env.PORT || 2000
const {errorHandler} = require('./middleware/errorMiddleware')

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

app.use("/user", userRoute)
app.use("/expense", expenseRoute)
app.use("/notification", notificationRoute)

app.use(errorHandler)

connectDB()

mongoose.connection.once("open", () => {
    console.log('Database connected!')
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})