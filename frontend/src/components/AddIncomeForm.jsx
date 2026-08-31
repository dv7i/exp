import React, { useState } from "react";
import Input from "./Input";

const EMOJIS = ["💰", "💵", "🏦", "📈", "🎁", "💼", "🪙"];

const AddIncomeForm = ({ onAddIncome }) => {
  const [form, setForm] = useState({ source: "", amount: "", date: "", icon: "💰" });

  const handleChange = (key, value) => setForm({ ...form, [key]: value });

  return (
    <div>
      <div className="flex gap-2 mb-4 flex-wrap">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => handleChange("icon", emoji)}
            className={`w-9 h-9 flex items-center justify-center rounded-lg text-lg border transition-colors ${
              form.icon === emoji ? "border-gold bg-gold/10" : "border-ink/15"
            }`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <Input
        label="Income Source"
        placeholder="e.g. Freelance, Salary"
        value={form.source}
        onChange={(e) => handleChange("source", e.target.value)}
      />
      <Input
        label="Amount"
        type="number"
        placeholder="e.g. 5000"
        value={form.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
      />
      <Input
        label="Date"
        type="date"
        value={form.date}
        onChange={(e) => handleChange("date", e.target.value)}
      />

      <button
        onClick={() => onAddIncome(form)}
        className="w-full bg-ink text-paper py-2.5 rounded-lg text-sm font-medium mt-2 hover:bg-ink/90 transition-colors border-b-2 border-gold"
      >
        Add Income
      </button>
    </div>
  );
};

export default AddIncomeForm;
