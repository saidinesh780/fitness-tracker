import { useState } from "react";
import "./App.css";

function App() {
  const [workout, setWorkout] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");
  const [records, setRecords] = useState([]);

  // Add Workout
  const addWorkout = () => {
    if (!workout || !duration || !calories) {
      alert("Please fill all fields");
      return;
    }

    const newWorkout = {
      id: Date.now(),
      workout,
      duration,
      calories,
    };

    setRecords([...records, newWorkout]);

    setWorkout("");
    setDuration("");
    setCalories("");
  };

  // Delete Workout
  const deleteWorkout = (id) => {
    setRecords(records.filter((item) => item.id !== id));
  };

  // Total Calories
  const totalCalories = records.reduce(
    (sum, item) => sum + Number(item.calories),
    0
  );

  return (
    <div className="container">
      <h1>🏋️ Fitness Tracker</h1>

      {/* Input Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Workout Name"
          value={workout}
          onChange={(e) => setWorkout(e.target.value)}
        />

        <input
          type="number"
          placeholder="Duration (minutes)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <input
          type="number"
          placeholder="Calories Burned"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
        />

        <button onClick={addWorkout}>Add Workout</button>
      </div>

      {/* Summary */}
      <div className="summary">
        <h3>Total Calories</h3>
        <p>{totalCalories}</p>
      </div>

      {/* Workout List */}
      <div className="list">
        <h3>Workout History</h3>

        {records.length === 0 && <p>No workouts added</p>}

        {records.map((item) => (
          <div className="card" key={item.id}>
            <div>
              <h4>{item.workout}</h4>
              <p>
                {item.duration} min | {item.calories} cal
              </p>
            </div>

            <button
              className="delete"
              onClick={() => deleteWorkout(item.id)}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
