const express = require('express')
const { protectUser } = require('../middleware/authmiddleware')
const { createExpense, getExpenses, updateExpense, getExpenseById, deleteExpense, getAllExpenses, deleteAllExpenses } = require('../controller/expenseController')
const router = express.Router()

router.post('/create-expense', protectUser, createExpense)
router.get('/get-expenses', protectUser, getExpenses)
router.get('/get-expense/:id', protectUser, getExpenseById)
router.put('/update-expense/:id', protectUser, updateExpense)
router.delete('/delete-expense/:id', protectUser, deleteExpense)
router.get('/expense-list', protectUser, getAllExpenses)
router.delete('/delete-expenses', protectUser, deleteAllExpenses)

module.exports = router