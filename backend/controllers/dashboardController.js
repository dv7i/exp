import mongoose from "mongoose";
import Income from "../models/Income.js";
import Expense from "../models/Expense.js";

export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user._id;
    const userObjectId = new mongoose.Types.ObjectId(userId);

    const totalIncomeAgg = await Income.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalExpenseAgg = await Expense.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalIncome = totalIncomeAgg[0]?.total || 0;
    const totalExpense = totalExpenseAgg[0]?.total || 0;

    const now = new Date();

    const last60DaysIncome = await Income.find({
      userId,
      date: { $gte: new Date(now - 60 * 24 * 60 * 60 * 1000), $lte: now },
    }).sort({ date: -1 });

    const last30DaysExpense = await Expense.find({
      userId,
      date: { $gte: new Date(now - 30 * 24 * 60 * 60 * 1000), $lte: now },
    }).sort({ date: -1 });

    const lastTransactions = [
      ...(await Income.find({ userId }).sort({ date: -1 }).limit(5)).map((txn) => ({
        ...txn.toObject(),
        type: "income",
      })),
      ...(await Expense.find({ userId }).sort({ date: -1 }).limit(5)).map((txn) => ({
        ...txn.toObject(),
        type: "expense",
      })),
    ].sort((a, b) => b.date - a.date);

    res.status(200).json({
      totalBalance: totalIncome - totalExpense,
      totalIncome,
      totalExpense,
      last60DaysIncome: {
        total: last60DaysIncome.reduce((sum, txn) => sum + txn.amount, 0),
        transactions: last60DaysIncome,
      },
      last30DaysExpense: {
        total: last30DaysExpense.reduce((sum, txn) => sum + txn.amount, 0),
        transactions: last30DaysExpense,
      },
      recentTransactions: lastTransactions,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};