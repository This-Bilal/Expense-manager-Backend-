const asyncHandler = require("express-async-handler");
const jwt = require('jsonwebtoken')
const JWT_SECRET = process.env.JWT_SECRET

const protectUser = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer") || req.cookies.token) {
        try {
            token = req.headers.authorization.split(" ")[1] || req.cookies.token

            if (!token) {
                return res.status(401).json({msg: 'Unauthorized, no token provided!'})
            }

            const decoded = jwt.verify(token, JWT_SECRET)
            req.userId = decoded.id

            const foundUser = await User.findById(decoded.id).select("-password").lean()

            if (!foundUser) {
                return res.status(401).json({msg: 'Unauthorized, user not found!'})
            }

            req.user = foundUser
            next()
        } catch (error) {
            console.error(error)
            return res.status(401).json({msg: 'Unauthorized, invalid token!'})
        }
    } else {
        return res.status(401).json({msg: 'Unauthorized, no token provided!'})
    }
})

module.exports = {protectUser}