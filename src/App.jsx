import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "habit-tracker-data";

function toDateString(date) {
  return date.toISOString().split("T")[0];
}

function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function getWeekDates(offset) {
  const monday = getMonday(new Date());
  monday.setDate(monday.getDate() + offset * 7);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function calculateStreak(habit) {
  let count = 0;
  const today = new Date();

  if (!habit.checks[toDateString(today)]) {
    today.setDate(today.getDate() - 1);
  }

  while (habit.checks[toDateString(today)]) {
    count++;
    today.setDate(today.getDate() - 1);
  }

  return count;
}

export default function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [habitName, setHabitName] = useState("");
  const [weekOffset, setWeekOffset] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const weekDates = useMemo(() => getWeekDates(weekOffset), [weekOffset]);
  const todayStr = toDateString(new Date());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  function addHabit(e) {
    e.preventDefault();

    const name = habitName.trim();
    if (!name) return;

    const newHabit = {
      id: crypto.randomUUID(),
      name,
      checks: {},
      createdAt: toDateString(new Date()),
    };

    setHabits([...habits, newHabit]);
    setHabitName("");
  }

  function deleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  function toggleCheck(habitId, dateStr) {
    const isFuture = dateStr > todayStr;
    if (isFuture) return;

    setHabits(
      habits.map((habit) => {
        if (habit.id !== habitId) return habit;

        return {
          ...habit,
          checks: {
            ...habit.checks,
            [dateStr]: !habit.checks[dateStr],
          },
        };
      })
    );
  }

  function startRename(habit) {
    setEditingId(habit.id);
    setEditingName(habit.name);
  }

  function saveRename(id) {
    const newName = editingName.trim();
    if (!newName) return;

    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, name: newName } : habit
      )
    );

    setEditingId(null);
    setEditingName("");
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">Weekly Habit Tracker</p>
          <h1>Build your streak, one day at a time.</h1>
          <p className="subtitle">
            Add daily habits, tick them off, and track your weekly progress.
          </p>
        </div>
      </section>

      <section className="card">
        <form className="add-form" onSubmit={addHabit}>
          <input
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            placeholder="Example: Read 30 min"
            aria-label="Habit name"
          />
          <button type="submit">Add Habit</button>
        </form>

        <div className="week-nav">
          <button onClick={() => setWeekOffset(weekOffset - 1)}>
            ← Previous
          </button>

          <button onClick={() => setWeekOffset(0)} disabled={weekOffset === 0}>
            This Week
          </button>

          <button onClick={() => setWeekOffset(weekOffset + 1)}>
            Next →
          </button>
        </div>

        {habits.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🌱</div>
            <h2>No habits yet</h2>
            <p>Add your first habit above and start building consistency.</p>
          </div>
        ) : (
          <div className="grid-wrapper">
            <table className="habit-grid">
              <thead>
                <tr>
                  <th className="habit-col">Habit</th>

                  {weekDates.map((date) => {
                    const dateStr = toDateString(date);
                    const isToday = dateStr === todayStr;

                    return (
                      <th
                        key={dateStr}
                        className={isToday ? "today-col" : ""}
                      >
                        <span className="day-name">
                          {date.toLocaleDateString("en-US", {
                            weekday: "short",
                          })}
                        </span>
                        <span className="day-date">{date.getDate()}</span>
                      </th>
                    );
                  })}

                  <th className="streak-col">Streak</th>
                  <th className="action-col">Action</th>
                </tr>
              </thead>

              <tbody>
                {habits.map((habit) => (
                  <tr key={habit.id}>
                    <td className="habit-name">
                      {editingId === habit.id ? (
                        <input
                          className="rename-input"
                          value={editingName}
                          autoFocus
                          onChange={(e) => setEditingName(e.target.value)}
                          onBlur={() => saveRename(habit.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveRename(habit.id);
                            if (e.key === "Escape") setEditingId(null);
                          }}
                        />
                      ) : (
                        <button
                          className="habit-title"
                          onDoubleClick={() => startRename(habit)}
                          title="Double click to rename"
                        >
                          {habit.name}
                        </button>
                      )}
                    </td>

                    {weekDates.map((date) => {
                      const dateStr = toDateString(date);
                      const checked = habit.checks[dateStr];
                      const isToday = dateStr === todayStr;
                      const isFuture = dateStr > todayStr;

                      return (
                        <td
                          key={dateStr}
                          className={isToday ? "today-col" : ""}
                        >
                          <button
                            className={`check-cell ${
                              checked ? "checked" : ""
                            }`}
                            disabled={isFuture}
                            onClick={() => toggleCheck(habit.id, dateStr)}
                            aria-label={`Toggle ${habit.name} on ${dateStr}`}
                          >
                            {checked ? "✓" : ""}
                          </button>
                        </td>
                      );
                    })}

                    <td className="streak">
                      🔥 {calculateStreak(habit)}
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteHabit(habit.id)}
                        aria-label={`Delete ${habit.name}`}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="hint">
          Tip: Double-click a habit name to rename it.
        </p>
      </section>
    </main>
  );
}