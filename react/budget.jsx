const { useState, useEffect } = React;
const CATEGORIES = ["Transport", "Akomodim", "Ushqim", "Aktivitete", "Tjetër"];

function loadExpenses() {
  try {
    const saved = JSON.parse(localStorage.getItem("expenses"));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

// mbledhim me cent se ndryshe 0.1 + 0.2 del gabim
function sum(list) {
  return list.reduce((total, item) => total + Math.round(item.amount * 100), 0) / 100;
}

function ExpenseForm({ onAdd }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const value = parseAmount(amount);

    if (name.trim() === "") {
      setError("Shkruani përshkrimin.");
      return;
    }
    if (value === null) {
      setError("Shuma duhet të jetë numër më i madh se 0 (maks. 2 shifra pas presjes).");
      return;
    }

    onAdd({ id: Date.now(), name: name.trim(), amount: value, category });
    setName("");
    setAmount("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="exp-name">Përshkrimi</label>
        <input id="exp-name" className="input" type="text" value={name} onChange={e => setName(e.target.value)} />
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label htmlFor="exp-amount">Shuma (EUR)</label>
          <input id="exp-amount" className="input" type="text" inputMode="decimal" value={amount}
                 onChange={e => setAmount(e.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="exp-category">Kategoria</label>
          <select id="exp-category" className="select" value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <p className="error-text mb-2">{error}</p>
      <button type="submit" className="btn btn-primary">Shto shpenzimin</button>
    </form>
  );
}

function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p>Nuk ka shpenzime ende.</p>;
  }
  return (
    <ul className="expense-list">
      {expenses.map(item => (
        <li key={item.id}>
          <span>{item.name} <span className="badge">{item.category}</span></span>
          <span>
            {item.amount.toFixed(2)} €
            <button type="button" className="btn btn-outline btn-sm" aria-label={"Fshi " + item.name}
                    onClick={() => onDelete(item.id)}>✕</button>
          </span>
        </li>
      ))}
    </ul>
  );
}

function CategoryTotals({ expenses }) {
  return (
    <div>
      <h3 className="category-title">Totali sipas kategorive</h3>
      <ul className="expense-list">
        {CATEGORIES.map(category => {
          const items = expenses.filter(item => item.category === category);
          if (items.length === 0) return null;
          return (
            <li key={category}>
              <span>{category}</span>
              <strong>{sum(items).toFixed(2)} €</strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function App() {
  const [expenses, setExpenses] = useState(loadExpenses);

  useEffect(() => {
    try {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    } catch (e) {}
    $(document).trigger("expenses:changed", [sum(expenses)]);
  }, [expenses]);

  return (
    <div>
      <ExpenseForm onAdd={item => setExpenses([...expenses, item])} />
      <ExpenseList expenses={expenses}
                   onDelete={id => setExpenses(expenses.filter(item => item.id !== id))} />
      {expenses.length > 0 && <CategoryTotals expenses={expenses} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("expenses-root")).render(<App />);
