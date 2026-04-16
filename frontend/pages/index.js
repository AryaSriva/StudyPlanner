import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const CalendarView = dynamic(() => import("../components/CalendarView"), {
  ssr: false,
});

export default function Home() {
  const [schedule, setSchedule] = useState([]);
  const [refresh, setRefresh] = useState(0);

  const fetchSchedule = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/schedule");
    const data = await res.json();
    setSchedule(data);
  };

  useEffect(() => {
    fetchSchedule();
  }, [refresh]);

  const triggerRefresh = () => {
    setRefresh((prev) => prev + 1);

    // wait for celery
    setTimeout(() => {
      setRefresh((prev) => prev + 1);
    }, 1200);
  };

  return (
    <div className="container">
      <h1>📅 Smart Study Planner</h1>

      <TaskForm onTaskAdded={triggerRefresh} />

      <TaskList refresh={refresh} />

      <CalendarView schedule={schedule} />
    </div>
  );
}
