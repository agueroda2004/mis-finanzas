import React from "react";
import UseMoneyCRC from "../../hooks/UseMoneyCRC";
import { CATEGORIES } from "../../constants/categoria.js";
import toast from "react-hot-toast";

const validateData = (data) => {
  if (data.type !== "income" && data.type !== "expense") {
    toast.error("Invalid movement type.");
    return false;
  }
  if (data.amount <= 0) {
    toast.error("Amount must be greater than zero.");
    return false;
  }
  if (!data.category) {
    toast.error("Please select a category.");
    return false;
  }
  if (!data.date) {
    toast.error("Please select a date.");
    return false;
  }
  return true;
};

function FormAddMovement({ setMovements }) {
  const [typeMovement, setTypeMovement] = React.useState("income");
  const [movement, setMovement] = React.useState({
    amount: 0,
    category: "",
    date: "",
    description: "",
  });

  const money = UseMoneyCRC(0);

  function handleSubmit(e) {
    e.preventDefault();
    const newMovement = {
      type: typeMovement,
      amount: money.value,
      category: movement.category,
      date: movement.date,
      description: movement.description,
    };

    const error = validateData(newMovement);
    if (!error) return;

    setMovements((prevMovements) => [...prevMovements, newMovement]);
    clearAll();
  }

  function clearAll() {
    setTypeMovement("income");
    setMovement({
      amount: 0,
      category: "",
      date: "",
      description: "",
    });
    money.reset();
  }

  return (
    <>
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-navy-dark text-xl font-bold">Add New Movement</h2>
        <p className="text-slate-500 text-sm">
          Log a new financial transaction
        </p>
      </div>
      <form className="p-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">
            Movement Type
          </label>
          <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              className={
                typeMovement === "income"
                  ? "flex-1 py-2 text-sm font-bold rounded-md bg-white text-primary shadow-sm"
                  : "flex-1 py-2 text-sm font-bold rounded-md text-slate-500 hover:text-primary transition-colors"
              }
              type="button"
              onClick={() => setTypeMovement("income")}
            >
              Income
            </button>
            <button
              className={
                typeMovement === "expense"
                  ? "flex-1 py-2 text-sm font-bold rounded-md bg-white text-rose-500 shadow-sm"
                  : "flex-1 py-2 text-sm font-bold rounded-md text-slate-500 hover:text-rose-500 transition-colors"
              }
              type="button"
              onClick={() => setTypeMovement("expense")}
            >
              Expense
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
              ₡
            </span>
            <input
              className="w-full pl-8 pr-4 py-3 rounded-lg border border-slate-200 bg-transparent focus:ring-2 focus:ring-primary focus:border-primary text-navy-dark transition-all outline-none"
              placeholder="0.00"
              step="0.01"
              type="text"
              min={0}
              value={money.formatted}
              onChange={money.onChange}
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">
            Category
          </label>
          <select
            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-transparent focus:ring-2 focus:ring-primary focus:border-primary text-navy-dark appearance-none outline-none"
            value={movement.category}
            onChange={(e) =>
              setMovement({ ...movement, category: e.target.value })
            }
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">Date</label>
          <input
            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-transparent focus:ring-2 focus:ring-primary focus:border-primary text-navy-dark outline-none"
            type="date"
            value={movement.date}
            onChange={(e) => setMovement({ ...movement, date: e.target.value })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700">
            Description
          </label>
          <textarea
            className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-transparent focus:ring-2 focus:ring-primary focus:border-primary text-navy-dark outline-none resize-none"
            placeholder="What was this for?"
            rows="3"
            value={movement.description}
            onChange={(e) =>
              setMovement({ ...movement, description: e.target.value })
            }
          ></textarea>
        </div>
        <button className="w-full py-4 bg-primary text-white font-black rounded-lg shadow-lg shadow-primary/20 hover:shadow-primary/30 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:scale-98 transition-all cursor-pointer">
          <span className="material-symbols-outlined">add_circle</span>
          Save Movement
        </button>
      </form>
    </>
  );
}

export default FormAddMovement;
