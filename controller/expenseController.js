const asyncHandler = require('express-async-handler')
const Expense = require('../model/expenseModel')
const Notification = require('../model/notificationModel')

const createExpense = asyncHandler(async (req, res) => {
    const {title, amount, category, type, paymentMethod, note, date} = req.body

    if (!title || !amount || !category || !type || !date) {
        return res.status(400).json({msg: 'Pls provide all required fields!'})
    }

    const expense = await Expense.create({
        user: req.userId,
        title,
        amount,
        category,
        type,
        paymentMethod,
        note,
        date
    })

    // Do this after all concerning notification has been created.
    await Notification.create({
    user: req.userId,
    type: "expense",
    message: `You have just created a new expense - ${expense.title}`,
    metadata: {expenseId: expense._id}
  })


    return res.status(201).json(expense)
})

const getExpenses = asyncHandler(async (req, res) => {
    const expenses = await Expense.find({user: req.userId}).sort({createdAt: -1})

    if (!expenses) {
        return res.status(404).json({msg: 'No expenses found!'})
    }

    return res.status(200).json({
        expenses,
        totalExpenses: expenses.length
    })
})

const getExpenseById = asyncHandler(async (req, res) => {
    const expenseId = req.params.id

    const expense = await Expense.findOne({_id: expenseId, user: req.userId})

    if (!expense) {
        return res.status(404).json({msg: "Expense NOT found!"})
    }

    return res.status(200).json(expense)
})

const updateExpense = asyncHandler(async (req, res) => {
    const expenseId = req.params.id

    const expense = await Expense.findOneAndUpdate(
        {_id: expenseId, user: req.userId},
        req.body,
        {new: true, runValidators: true}
    )

    if (!expense) {
        return res.status(404).json({msg: 'Expense NOT found!'})
    }

    await Notification.create({
    user: req.userId,
    type: "expense",
    message: `You have just updated an expense - ${expense.title}`,
    metadata: {expenseId: expense._id}
  })

    return res.status(200).json(expense)
})

const deleteExpense = asyncHandler(async (req, res) => {
    const expenseId = req.params.id
    const expense = await Expense.findOne({_id: expenseId, user: req.userId})

    if (!expense) {
        return res.status(404).json({msg: 'Expense NOT found!'})
    }

    await expense.deleteOne()

    await Notification.create({
    user: req.userId,
    type: "expense",
    message: `You have just deleted an expense - ${expense.title}`,
    metadata: {expenseId: expense._id}
  })

    return res.status(200).json({msg: 'Expense deleted successfully!'})
})

const getAllExpenses = asyncHandler(async (req, res) => {
const expenses = await Expense.find().populate("user", "name email").sort({createdAt: -1})

    return res.status(200).json({
        expenses,
        totalExpenses: expenses.length
    })
})

const deleteAllExpenses = asyncHandler(async (req, res) => {
    const expenses = await Expense.find({user: req.userId})

    if (expenses.length === 0) {
        return res.status(400).json({msg: 'No expense created yet for this user.'})
    }

    await Expense.deleteMany()

    await Notification.create({
    user: req.userId,
    type: "expense",
    message: `You have just deleted all expense - ${expense.title}`,
    metadata: {expenseId: expense._id}
  })

    return res.status(200).json({msg: 'Expenses deleted successfully'})
})

module.exports = {
    createExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense,
    getAllExpenses,
    deleteAllExpenses
}