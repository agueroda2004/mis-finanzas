import FormAddMovement from "./components/FormAddMovement";
import { getMonth, getYear } from "../utils/dateFunctions.js";
import { YEARS } from "../constants/years.js";
import { MONTHS } from "../constants/month.js";
import { useEffect, useState } from "react";
import { formatter } from "../utils/moneyFormatter.js";

function parseMovementDate(dateValue) {
  // Soporta:
  // - "YYYY-MM-DD" (recomendado)
  // - ISO "2026-01-31T18:00:00.000Z"
  if (typeof dateValue !== "string") return new Date(dateValue);

  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue);
  if (m) {
    const y = Number(m[1]);
    const mo = Number(m[2]) - 1;
    const d = Number(m[3]);
    return new Date(y, mo, d); // ✅ fecha local (sin corrimiento por UTC)
  }

  return new Date(dateValue);
}

function saveTransaction(movements) {
  localStorage.setItem("movements", JSON.stringify(movements));
}

function saveBalance(balance) {
  localStorage.setItem("balance", JSON.stringify(balance));
}

function getBalance(movements) {
  const incomes = movements
    .filter((movement) => movement.type === "income")
    .reduce((total, movement) => total + movement.amount, 0);
  const expenses = movements
    .filter((movement) => movement.type === "expense")
    .reduce((total, movement) => total + movement.amount, 0);
  return incomes - expenses;
}

function getMovementsByMonthYear(movements, month, year) {
  return movements.filter((movement) => {
    const movementDate = parseMovementDate(movement.date);
    return (
      movementDate.getMonth() === Number(month) &&
      movementDate.getFullYear() === Number(year)
    );
  });
}

function getExpenses(movements, month, year) {
  return formatter.format(
    getMovementsByMonthYear(movements, month, year)
      .filter((movement) => movement.type === "expense")
      .reduce((total, movement) => total + movement.amount, 0),
  );
}

function getIncomes(movements, month, year) {
  return formatter.format(
    getMovementsByMonthYear(movements, month, year)
      .filter((movement) => movement.type === "income")
      .reduce((total, movement) => total + movement.amount, 0),
  );
}

const currentMonth = new Date().getMonth();

function App() {
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(getYear());
  const [balance, setBalance] = useState(() => {
    return localStorage.getItem("balance")
      ? JSON.parse(localStorage.getItem("balance"))
      : 0;
  });
  const [movements, setMovements] = useState(() => {
    const savedMovements = localStorage.getItem("movements");
    return savedMovements ? JSON.parse(savedMovements) : [];
  });

  useEffect(() => {
    saveTransaction(movements);
  }, [movements]);

  useEffect(() => {
    setBalance(getBalance(movements));
    saveBalance(getBalance(movements));
  }, [movements]);

  return (
    <div className="px-4 md:px-10 lg:px-40 py-8 max-w-400 mx-auto">
      <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-navy-dark text-3xl font-black tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 text-base font-normal">
            Manage your daily income and expenses for{" "}
            <span className="font-bold text-primary">
              {getMonth()} {getYear()}
            </span>
          </p>
        </div>
      </div>
      <div className="flex justify-between md:grid-cols-4 gap-6 mb-10 flex-wrap">
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white border border-slate-200 shadow-sm w-100 max-w-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
              Total Income
            </p>
            <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">
              trending_up
            </span>
          </div>
          <p className="text-navy-dark tracking-tight text-3xl font-black">
            {getIncomes(movements, month, year)}
          </p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white border border-slate-200 shadow-sm w-100 max-w-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
              Total Expenses
            </p>
            <span className="material-symbols-outlined text-rose-500 bg-rose-500/10 p-2 rounded-lg">
              trending_down
            </span>
          </div>
          <p className="text-navy-dark tracking-tight text-3xl font-black">
            {getExpenses(movements, month, year)}
          </p>
        </div>
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-white border border-primary/30 shadow-sm ring-2 ring-primary/5 w-100 max-w-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
              Current Balance
            </p>
            <span className="material-symbols-outlined text-blue-500 bg-blue-500/10 p-2 rounded-lg">
              account_balance
            </span>
          </div>
          <p className="text-navy-dark tracking-tight text-3xl font-black">
            {formatter.format(balance)}
          </p>
          <p className="text-blue-500 text-sm font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">info</span>{" "}
            Incl. prev. balance
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <FormAddMovement setMovements={setMovements} />
        </section>
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg text-navy-dark">
              Recent Movements
            </h3>
            <div className="flex items-center gap-2">
              <select
                className="text-sm border-slate-200 rounded-lg bg-transparent py-1.5 pl-3 pr-8 focus:ring-primary text-slate-600"
                onChange={(e) => setMonth(e.target.value)}
                value={month}
              >
                {MONTHS.map((month, index) => (
                  <option key={index} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </select>
              <select
                className="text-sm border-slate-200 rounded-lg bg-transparent py-1.5 pl-3 pr-8 focus:ring-primary text-slate-600"
                onChange={(e) => setYear(e.target.value)}
                value={year}
              >
                {YEARS.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {/* max-h-96 y overflow-y-auto para que aparezca el scroll en la tabla */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden max-h-96 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-right">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Muestra un mensaje si no hay movimientos aun */}
                {getMovementsByMonthYear(movements, month, year).length ===
                  0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-4 text-sm text-slate-500 text-center"
                    >
                      No movements available.
                    </td>
                  </tr>
                )}
                {getMovementsByMonthYear(movements, month, year).map(
                  (movement, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {parseMovementDate(movement.date).toLocaleDateString(
                          "es-CR",
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {movement.description}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {movement.category}
                      </td>
                      <td
                        className={`px-6 py-4 text-sm font-bold text-right ${
                          movement.type === "income"
                            ? "text-green-600"
                            : "text-rose-500"
                        }`}
                      >
                        {movement.type === "income" ? "+" : "-"}{" "}
                        {formatter.format(movement.amount)}
                      </td>
                      <td className="px-6 py-4 text-sm text-right">
                        <button
                          className="text-rose-500 hover:underline font-bold"
                          onClick={() => {
                            const updatedMovements = movements.filter(
                              (_, i) => i !== index,
                            );
                            setMovements(updatedMovements);
                          }}
                        >
                          <span className="material-symbols-outlined text-gray-200 hover:text-rose-500 cursor-pointer transition-colors">
                            delete
                          </span>
                        </button>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
            <div className="p-6 bg-slate-50 flex justify-center">
              <button className="text-sm font-bold text-primary hover:underline">
                End
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
