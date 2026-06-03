const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: {
      type: String,
      required: [true, "Title is required!"],
      trim: true,
    },
    type: {
      type: String,
      require: [true, "Type is required!"],
      email: ["income", "expense"],
      enum: ["income", "expense"],
    },
    amount: {
      type: Number,
      required: [true, "Amount is required!"],
      min: [0, "Amount must be a positive number!"],
    },
    category: {
      type: String,
      require: [true, "Categpry is required!"],
      enum: [
        "salary",
        "transportation",
        "investment",
        "utilities",
        "food",
        "entertainment",
        "other",
      ],
    },
    paymentMethod: {
      type: String,
      required: [true, "Payment method is required!"],
      enum: ["cash", "credit card", "debit card", "bank transfer", "other"],
      default: "cash",
    },
    note: { type: String, trim: true },
    date: { type: Date, require: [true, "Date is required!"] },
  },
  { timestamps: true },
);

const Expense = mongoose.model("Expense", expenseSchema)
module.exports = Expense