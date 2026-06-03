const express = require('express')
const { protectUser } = require('../middleware/authMiddleware')
const { getUserNotifications, deleteNotification, deleteAllNotification } = require('../controller/notificationController')
const router = express.Router()

router.get('/get-notifications', protectUser, getUserNotifications)
router.delete('/delete-notification/:id', protectUser, deleteNotification)
router.delete('/delete-all-notifications', protectUser, deleteAllNotification)

module.exports = router