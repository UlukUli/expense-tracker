import React from "react";

const ExpenseList = ({ items, onDelete }) => {
  return (
    <div className="card">
      {/* если расходов нет */}
      {items.length === 0 && <p>Расходов пока нет</p>}

      {/* выводим список расходов */}
      {items.map((item) => (
        <div key={item.id} className="expense">
          <div>
            {/* название продукта */}
            <strong>{item.title}</strong>

            {/* дата покупки */}
            <p>{item.date}</p>
          </div>

          <div className="right">
            {/* цена */}
            <span>{item.price} $</span>

            {/* кнопка удаления */}
            <button onClick={() => onDelete(item.id)}>Удалить</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;