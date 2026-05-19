import React from "react";
import AddExpenseForm from "./components/AddExpenseForm";
import UserProfile from "./components/UserProfile";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">

      <UserProfile />

      <h1 className="text-3xl font-bold text-center mb-6">
        Expense Tracker
      </h1>

      <AddExpenseForm />
    </div>
  );
};

export default App;