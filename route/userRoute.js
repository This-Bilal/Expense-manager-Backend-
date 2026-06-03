const express = require('express')
const { registerUser, loginUser, getUser, updateUser, deleteUser, logoutUser, allUsers, getUserById } = require('../controller/userController')
const { protectUser } = require('../middleware/authmiddleware')
const router = express.Router()

router.route('/register').post(registerUser)
router.post('/login', loginUser)
router.get('/get-User', protectUser, getUser)
router.patch('/update-user', protectUser, updateUser)
router.delete('/delete-user', protectUser, deleteUser)
router.post('/logout', protectUser, logoutUser)
router.get('/users-list', protectUser, allUsers)
router.get('/:id', protectUser, getUserById)

module.exports = router