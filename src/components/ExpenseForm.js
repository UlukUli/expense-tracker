import React, { useState } from "react";

const ExpenseForm = ({ onAdd }) => {
  // 🔹 состояние для названия продукта
  const [title, setTitle] = useState("");

  // 🔹 состояние для цены
  const [price, setPrice] = useState("");

  // 🔹 состояние для даты
  const [date, setDate] = useState("");

  // 🔹 ошибка (если пользователь ввёл неправильно)
  const [error, setError] = useState("");

  // 🔹 обработка отправки формы
  const submitHandler = (e) => {
    e.preventDefault(); // предотвращаем перезагрузку страницы

    // проверка на пустые поля
    if (title.trim() === "" || price.trim() === "" || date === "") {
      setError("Все поля обязательны");
      return;
    }

    // проверка цены
    if (+price <= 0) {
      setError("Цена должна быть больше 0");
      return;
    }

    // передаём данные в App.js
    onAdd({ title, price: +price, date });

    // очищаем форму после добавления
    setTitle("");
    setPrice("");
    setDate("");
    setError("");
  };

  return (
    <form className="card" onSubmit={submitHandler}>
      {/* вывод ошибки */}
      {error && <p className="error">{error}</p>}

      {/* название продукта */}
      <input
        type="text"
        placeholder="Название продукта"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* цена */}
      <input
        type="number"
        placeholder="Цена"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      {/* дата (календарь) */}
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {/* кнопка добавления */}
      <button type="submit">Добавить расход</button>
    </form>
  );
};

export default ExpenseForm;