const { useState } = React;

const destinations = [
  { name: "Bali", type: "beach", budget: "low" },
  { name: "Barcelona", type: "beach", budget: "high" },
  { name: "Rome", type: "history", budget: "low" },
  { name: "Paris", type: "history", budget: "high" },
  { name: "Tokyo", type: "city", budget: "low" },
  { name: "New York", type: "city", budget: "high" }
];

const types = [
  { value: "beach", label: "Beach and sun" },
  { value: "history", label: "History and art" },
  { value: "city", label: "Big city life" }
];

const budgets = [
  { value: "low", label: "I want to save money" },
  { value: "high", label: "I can spend more" }
];


function Question({ title, options, onChoose }) {
  return (
    <div>
      <h3>{title}</h3>
      <div className="quiz-options">
        {options.map((option) => (
          <button key={option.value} className="quiz-option" onClick={() => onChoose(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function TripQuiz() {
  const [type, setType] = useState("");
  const [budget, setBudget] = useState("");


  const result = destinations.find(function (place) {
    return place.type === type && place.budget === budget;
  });

  function restart() {
    setType("");
    setBudget("");
  }

 
  function saveCity() {
    localStorage.setItem("wanderly:lastCity", result.name);
  }

  return (
    <div className="quiz-box">
      {type === "" && <Question title="1. What do you like?" options={types} onChoose={setType} />}

      {type !== "" && budget === "" && <Question title="2. What is your budget?" options={budgets} onChoose={setBudget} />}

      {budget !== "" && (
        <div>
          <p>You should travel to</p>
          <h3>{result.name}</h3>
          <a href="weather.html" className="btn btn-primary" onClick={saveCity}>See the weather</a>{" "}
          <button className="btn btn-outline" onClick={restart}>Start again</button>
        </div>
      )}
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("quiz-root")).render(<TripQuiz />);