import { useState, useEffect } from "react";

export default function Calendar() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("events");
    return saved ? JSON.parse(saved) : {};
  });

  const [selectedDate, setSelectedDate] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const daysInMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate();

  const month = new Date().toLocaleString("default", { month: "long" });
  const year = new Date().getFullYear();

  function addEvent() {
    if (!selectedDate || !title.trim()) return;

    setEvents({
      ...events,
      [selectedDate]: [...(events[selectedDate] || []), title],
    });

    setTitle("");
  }

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>📅 Calendar - {month} {year}</h2>

      {/* Add Event */}
      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <input
          placeholder="Event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button
          onClick={addEvent}
          style={{
            padding: "8px 15px",
            background: "#0f172a",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Add Event
        </button>
      </div>

      {/* Calendar Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "10px",
        }}
      >
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateKey = `${year}-${String(new Date().getMonth() + 1).padStart(
            2,
            "0"
          )}-${String(day).padStart(2, "0")}`;

          return (
            <div
              key={day}
              style={{
                background: "white",
                padding: "10px",
                borderRadius: "8px",
                minHeight: "80px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
              }}
            >
              <strong>{day}</strong>
              {events[dateKey]?.map((ev, idx) => (
                <div
                  key={idx}
                  style={{
                    fontSize: "12px",
                    background: "#e0f2fe",
                    padding: "3px 5px",
                    borderRadius: "4px",
                    marginTop: "4px",
                  }}
                >
                  {ev}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
