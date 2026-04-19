import React, { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./styles.css";

function App() {
  // состояние для хранения всех расходов
  const [expenses, setExpenses] = useState([]);

  // 🔹 загрузка данных из localStorage при запуске приложения
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses"));

    // проверяем, что данные существуют и это массив
    if (saved && Array.isArray(saved)) {
      setExpenses(saved);
    }
  }, []);

  // 🔹 каждый раз когда меняются расходы — сохраняем их в localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // 🔹 функция добавления нового расхода
  const addExpense = (expense) => {
    setExpenses((prev) => [
      ...prev,
      { ...expense, id: Math.random().toString() }, // добавляем уникальный id
    ]);
  };

  // 🔹 функция удаления расхода по id
  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="container">
      <h1>Expense Tracker 💰</h1>

      {/* форма добавления расходов */}
      <ExpenseForm onAdd={addExpense} />

      {/* список расходов */}
      <ExpenseList items={expenses} onDelete={deleteExpense} />
    </div>
  );
}

export default App;