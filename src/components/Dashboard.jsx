
import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ListTodo,
  Plus,
  Pencil,
  Trash2,
  X
} from "lucide-react";

function Dashboard({
  tasks,
  addTask,
  deleteTask,
  toggleTask,
  editTask,
  searchTerm
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Task statistics
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  // Search and filter functionality
  const filteredTasks = tasks.filter((task) => {
    const search = (searchTerm || "").toLowerCase().trim();

    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && task.completed) ||
      (filter === "Pending" && !task.completed);

    const matchesSearch =
      (task.title || "").toLowerCase().includes(search) ||
      (task.description || "").toLowerCase().includes(search);

    return matchesFilter && matchesSearch;
  });

  // Add and update task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const taskData = {
      title: title.trim(),
      description: description.trim()
    };

    if (editingId !== null) {
      editTask(editingId, taskData);
    } else {
      addTask(taskData);
    }

    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setEditingId(null);
    setShowForm(false);
  };

  // Edit task
  const startEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setEditingId(task.id);
    setShowForm(true);
  };

  return (
    <div className="dashboard">

      {/* Welcome Section */}
      <div className="welcome-section">
        <div>
          <h1>Welcome back! 👋</h1>
          <p>Here's what's happening with your tasks today.</p>
        </div>

        <button
          className="add-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add New Task
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon purple">
            <ListTodo />
          </div>
          <p>Total Tasks</p>
          <h2>{tasks.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Clock />
          </div>
          <p>Pending Tasks</p>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <CheckCircle2 />
          </div>
          <p>Completed Tasks</p>
          <h2>{completed}</h2>
        </div>

      </div>

      {/* Tasks Section */}
      <section className="tasks-section" id="tasks">

        <div className="tasks-header">
          <div>
            <h2>My Tasks</h2>
            <p>Keep track of your daily activities.</p>
          </div>

          {/* Filters */}
          <div className="filter-buttons">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={
                  filter === item
                    ? "filter active-filter"
                    : "filter"
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <form className="task-form" onSubmit={handleSubmit}>

            <div className="form-heading">
              <h3>
                {editingId !== null ? "Edit Task" : "Create New Task"}
              </h3>

              <button
                type="button"
                className="close-button"
                onClick={resetForm}
              >
                <X size={20} />
              </button>
            </div>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Enter task description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />

            <button className="add-button" type="submit">
              {editingId !== null ? "Update Task" : "Save Task"}
            </button>

          </form>
        )}

        {/* Task List */}
        <div className="task-list">

          {filteredTasks.length === 0 ? (

            <div className="empty-state">
              <ListTodo size={40} />

              <h3>
                {searchTerm
                  ? "No matching tasks found"
                  : "No tasks found"}
              </h3>

              <p>
                {searchTerm
                  ? "Try another search keyword."
                  : "Add a task to get started."}
              </p>
            </div>

          ) : (

            filteredTasks.map((task) => (

              <div className="task-card" key={task.id}>

                {/* Complete Button */}
                <button
                  className="complete-button"
                  onClick={() => toggleTask(task.id)}
                  title="Toggle completion"
                >
                  {task.completed ? (
                    <CheckCircle2 color="#16a34a" size={23} />
                  ) : (
                    <Circle size={23} />
                  )}
                </button>

                {/* Task Details */}
                <div className="task-info">

                  <h3
                    className={
                      task.completed ? "completed-title" : ""
                    }
                  >
                    {task.title}
                  </h3>

                  <p>
                    {task.description || "No description provided"}
                  </p>

                  <span
                    className={
                      task.completed
                        ? "status completed-status"
                        : "status pending-status"
                    }
                  >
                    {task.completed ? "Completed" : "Pending"}
                  </span>

                </div>

                {/* Edit and Delete */}
                <div className="task-actions">

                  <button
                    onClick={() => startEdit(task)}
                    title="Edit task"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    title="Delete task"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            ))

          )}

        </div>
      </section>

    </div>
  );
}

export default Dashboard;
