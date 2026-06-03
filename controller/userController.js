const asyncHandler = require("express-async-handler");
const { generateToken } = require("../utils");
const bcrypt = require("bcrypt");
const User = require('../model/userModel');
const Expense = require("../model/expenseModel");
const Notification = require("../model/notificationModel");

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ msg: "All fields are required!" });
  }

  if (password.length < 8 || password.length > 20) {
    return res.status(400).json({ msg: "Password must be between 8 and 20 characters!" });
  }

  const userExist = await User.findOne({ email });

  if (userExist) {
    return res.status(400).json({ msg: "Email is already in use!" });
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  await user.save();

  const token = generateToken(user._id);
  res.cookie("token", token, {
    path: "/",
    httpOnly: true,
    expires: new Date(Date.now() + 1000 * 86400 * 7), // 7 days
    secure: true,
  });

  // Do this after the notification controller and all has been created.
  await Notification.create({
    user: user._id,
    type: "user",
    message: "Registration successfull!",
    metadata: {userId: user._id}
  })

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token,
  });
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: "All fields are required!" });
  }

  let user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ msg: "User NOT found, pls create an account!" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ msg: "Invalid password!" });
  }

  const token = generateToken(user._id);

  res.cookie("token", token, {
    path: "/",
    httpOnly: true,
    expires: new Date(Date.now() + 1000 * 86400 * 7), // 7 days
    secure: true,
  });

  await Notification.create({
    user: user._id,
    type: "user",
    message: "Login successfull!",
    metadata: {userId: user._id}
  })


  res.status(200).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token,
  });
});

const getUser = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const user = await User.findById(userId).select("-password").lean();

  if (!user) {
    return res.status(404).json({ msg: "User not found!" });
  }

  return res.status(200).json({ user });
});

const updateUser = asyncHandler(async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ msg: "Name is required!" });
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    { name },
    {
      new: true,
      runValidators: true,
    },
  ).select("-password")

    if (!updatedUser) {
        return res.status(404).json({msg: 'User NOT found!'})
    }

    await Notification.create({
    user: user._id,
    type: "user",
    message: "User profile updated successfull!",
    metadata: {userId: user._id}
  })


    res.status(200).json({user: updatedUser})
});

const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)

    if (!user) {
        return res.status(404).json({msg: 'User NOT found'})
    }

    await Expense.deleteMany({user: req.user._Id})
    await Notification.deleteMany({user: req.user._Id})
    
    await user.deleteOne()

    res.cookie("token", " ",{
        path: "/",
        httpOnly: true,
        expires: new Date(0),
        secure: process.env.NODE_ENV === "production"
    })

    res.status(200).json({msg: 'User deleted successfully!'})
})

const logoutUser = asyncHandler(async (req, res) => {
        res.cookie("token", " ",{
        path: "/",
        httpOnly: true,
        expires: new Date(0),
        secure: process.env.NODE_ENV === "production"
    })

    res.status(200).json({msg: 'User logged out successfully!'})
})

const allUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").lean()

  if (!users) {
    return res.status(400).json({msg: 'No user created yet.'})
  }

  return res.status(200).json({
    msg: 'Users list',
    data: users
  })
})

const getUserById = asyncHandler(async (req, res) => {
  const userId = req.params.id

  const user = await User.findById(userId).select("-password").lean();

  if (!user) {
    return res.status(404).json({msg: 'User not found'})
  }

  return res.status(200).json({
    msg: `User with id (${userId}) details`,
    data: user
  })
})


module.exports = {registerUser, loginUser, getUser, updateUser, deleteUser, logoutUser, allUsers, getUserById}