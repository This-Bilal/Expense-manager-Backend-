const asyncHandler = require("express-async-handler");
const jwt = require('jsonwebtoken')
const JWT_SECRET = process.env.JWT_SECRET
const User = require('../model/userModel')

const protectUser = asyncHandler(async (req, res, next) => {
    const token = req.cookies.token

   if (!token) {
    return res.status(401).json({msg: 'Unauthorized, no token provided!'})
   }

   try {
    const decoded = jwt.verify(token, JWT_SECRET)

    const user = await User.findById(decoded.id).select("-password").lean()

    if (!user) {
        return res.status(401).json({msg: 'Unauthorized, user not found!'})
    }

    req.userId = user._id
    req.user = user
    next()
   } catch (error) {
    return res.status(401).json({msg: 'Unauthorized, invalid token!'})
   }
})

module.exports = {protectUser}