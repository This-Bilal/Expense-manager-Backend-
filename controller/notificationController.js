const asyncHandler = require('express-async-handler')
const Notification = require('../model/notificationModel')

const getUserNotifications = asyncHandler(async (req, res) => {
    const notifications = await Notification.find({user: req.userId}).sort({createdAt: -1}).limit(50)

    res.status(200).json({
        count: notifications.length,
        notifications
    })
})

const deleteNotification = asyncHandler(async (req, res) => {
    const notificationId = req.params.id

    const notification = await Notification.findOneAndDelete({
        _id: notificationId,
        user: req.userId
    })

    if (!notification) {
        return res.status(404).json({msg: 'Notification NOT found!'})
    }

    return res.status(200).json({msg: "Notification deleted successfully!"})
})

const deleteAllNotification = asyncHandler(async (req, res) => {
    const notifications = await Notification.find({user: req.userId})

    if (!notifications || notifications.length === 0) {
        return res.status(404).json({msg: 'No notification found!'})
    }

    await Notification.deleteMany({user: req.userId})

    return res.status(200).json({msg: 'All notifications deleted successfully!'})
})

module.exports = {getUserNotifications, deleteNotification, deleteAllNotification}