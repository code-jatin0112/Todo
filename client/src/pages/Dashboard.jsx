import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import ActivityTimeline from "../components/activity/ActivityTimeline";
function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [refreshActivity, setRefreshActivity] = useState(false);

  const [form, setForm] = useState({
    task: "",
    startTime: "",
    endTime: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/todos");
      setTasks(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/todos/${editingId}`, form);
        setEditingId(null);
      } else {
        await API.post("/todos", form);
      }

      setForm({
        task: "",
        startTime: "",
        endTime: "",
      });

      fetchTasks();
      setRefreshActivity((prev) => !prev);

    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (todo) => {
    setEditingId(todo._id);

    setForm({
      task: todo.task,
      startTime: todo.startTime,
      endTime: todo.endTime,
    });
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/todos/${id}`);

      fetchTasks();
      setRefreshActivity((prev) => !prev);

    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">

      <div className="header">

        <h1>Today's Schedule</h1>

        <button onClick={logout}>
          Logout
        </button>

      </div>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="task"
          placeholder="Enter Task..."
          value={form.task}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingId ? "Update Task" : "Add Task"}
        </button>

      </form>

      <div className="schedule-list">

        {tasks.length === 0 ? (

          <h3
            style={{
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            No Tasks Added
          </h3>

        ) : (

          tasks.map((todo) => (

            <div
              className="schedule-card"
              key={todo._id}
            >

              <div className="schedule-time">
                {formatTime(todo.startTime)} -{" "}
                {formatTime(todo.endTime)}
              </div>

              <div className="schedule-task">
                {todo.task}
              </div>

              <div className="buttons">

                <button
                  onClick={() => handleEdit(todo)}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(todo._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

            <ActivityTimeline refresh={refreshActivity} />

    </div>
  );
}

function formatTime(time) {
  if (!time) return "";

  const [hour, minute] = time.split(":");

  let h = parseInt(hour);

  const ampm = h >= 12 ? "PM" : "AM";

  h = h % 12;

  if (h === 0) h = 12;

  return `${h}:${minute} ${ampm}`;
}

export default Dashboard;