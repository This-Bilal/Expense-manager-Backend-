const mongoose = require('mongoose')
const MONGODB_URI = process.env.MONGODB_URI

const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI)
    } catch (error) {
        console.log('Database connection error:', error.message)
        process.emit(1)
    }
}

module.exports = connectDB