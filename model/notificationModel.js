const mongoose = require('mongoose')

const notificationSchema = new mongoose.Schema(
    {
        user: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
        type: {
            type: String,
            enum: ["expense", "user"],
            required: [true, "Notification type is required!"]
        },
        message: {type: String, required: [true, "Message is required!"]},
        metadata: {type: Object}
    },
    {timestamps: true}
)

const Notification = mongoose.model("Notification", notificationSchema)
module.exports = Notification