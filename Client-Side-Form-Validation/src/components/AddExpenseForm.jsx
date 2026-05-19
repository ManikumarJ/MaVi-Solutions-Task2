import React, { useState } from "react";
import { supabase } from "../supabaseClient";

const AddExpenseForm = () => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  // Set today's date as the default value
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [error, setError] = useState("");

  // Client-side validation flag for disabling button
  const isValid =
    amount &&
    Number(amount) > 0 &&
    description.trim() !== "" &&
    date !== "";

  const validateForm = () => {
    if (!amount || Number(amount) <= 0) {
      setError("Amount must be greater than 0");
      return false;
    }

    if (!description.trim()) {
      setError("Description is required");
      return false;
    }

    if (!date) {
      setError("Please select a date");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const { error } = await supabase.from("expenses").insert([
      {
        amount: Number(amount),
        description: description.trim(),
        date,
      },
    ]);

    if (error) {
      setError("Failed to add expense: " + error.message);
    } else {
      alert("Expense added successfully!");
      setAmount("");
      setDescription("");
      setDate(new Date().toISOString().split("T")[0]); // Reset to today
      setError("");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow mt-10">
      <h2 className="text-2xl font-bold mb-4">Add Expense</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Amount</label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Description</label>
          <input
            type="text"
            placeholder="e.g., Groceries"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={!isValid}
          className={`w-full p-2 rounded text-white font-medium transition ${
            isValid ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          Add Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpenseForm;