import { useMemo } from "react";

export default function CalendarView({ schedule }) {
  const safeSchedule = Array.isArray(schedule) ? schedule : [];

  const grouped = useMemo(() => {
    const map = {};

    for (let item of safeSchedule) {
      if (!item || !item.date) continue;

      const date = new Date(item.date);
      if (isNaN(date.getTime())) continue;

      const key = date.toDateString();

      const taskName =
        typeof item.task === "string" ? item.task : item.task?.title || "Task";

      if (!map[key]) map[key] = [];

      map[key].push({
        title: taskName,
        hours: item.hours || 0,
        raw: item,
      });
    }

    return map;
  }, [safeSchedule]);

  const days = Object.keys(grouped);

  return (
    <div className="calendar-container">
      {days.length === 0 ? (
        <p className="empty">No schedule yet 🚀</p>
      ) : (
        days.map((day) => (
          <div key={day} className="calendar-day">
            <h3>{day}</h3>

            {grouped[day].map((task, i) => (
              <div key={i} className="calendar-event">
                <span className="task-title">{task.title}</span>
                <span className="task-hours">{task.hours}h</span>

                {/* Hover tooltip */}
                <div className="tooltip">
                  <p>
                    <strong>{task.title}</strong>
                  </p>
                  <p>Hours: {task.hours}</p>
                  <p>Deadline: {new Date(task.raw.date).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
