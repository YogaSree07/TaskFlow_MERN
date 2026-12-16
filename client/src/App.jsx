import React, { useCallback, useEffect, useMemo, useState } from "react";

const API = "/api/tasks";
const emptyForm = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams();
      if (statusFilter !== "All") query.set("status", statusFilter);
      if (priorityFilter !== "All") query.set("priority", priorityFilter);
      if (search.trim()) query.set("search", search.trim());
      const response = await fetch(`${API}?${query.toString()}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to load tasks");
      setTasks(result.data);
    } catch (err) {
      setError(`${err.message}. Check that the server and MongoDB are running.`);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, priorityFilter]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(t => t.status === "Pending").length,
    progress: tasks.filter(t => t.status === "In Progress").length,
    completed: tasks.filter(t => t.status === "Completed").length
  }), [tasks]);

  const updateField = (event) => setForm(prev => ({ ...prev, [event.target.name]: event.target.value }));

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const submitTask = async (event) => {
    event.preventDefault();
    setNotice("");
    if (form.title.trim().length < 3) {
      setError("Please enter a task title with at least 3 characters.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, title: form.title.trim(), description: form.description.trim(),
        dueDate: form.dueDate || null };
      const response = await fetch(editingId ? `${API}/${editingId}` : API, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || result.errors?.join(", ") || "Could not save task");
      setNotice(editingId ? "Task updated successfully." : "Task added successfully.");
      resetForm();
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeStatus = async (task, status) => {
    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not update status");
      setNotice("Task status updated.");
      fetchTasks();
    } catch (err) { setError(err.message); }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This action cannot be undone.`)) return;
    try {
      const response = await fetch(`${API}/${task._id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Could not delete task");
      setNotice("Task deleted.");
      fetchTasks();
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">T</span><span>taskflow</span></div>
        <div className="side-label">WORKSPACE</div>
        <div className="nav-item active"><span>▦</span> My Tasks</div>
        <div className="sidebar-bottom">
          <div className="profile"><div className="avatar">Y</div><div><strong>My Workspace</strong><small>Personal planner</small></div></div>
          <p className="side-note">Plan clearly. Work smarter.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="eyebrow">WORKSPACE / OVERVIEW</span><h1>My Tasks</h1><p className="subtitle">Stay organized and make progress every day.</p></div>
          <div className="today-chip">◷ <span>{new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span></div>
        </header>

        <section className="stats-grid">
          <Stat label="Total tasks" value={stats.total} icon="▤" tone="blue" />
          <Stat label="Pending" value={stats.pending} icon="◷" tone="amber" />
          <Stat label="In progress" value={stats.progress} icon="↗" tone="violet" />
          <Stat label="Completed" value={stats.completed} icon="✓" tone="green" />
        </section>

        {error && <div className="alert error"><span>!</span>{error}<button onClick={() => setError("")}>×</button></div>}
        {notice && <div className="alert success"><span>✓</span>{notice}<button onClick={() => setNotice("")}>×</button></div>}

        <section className="content-grid">
          <div className="panel form-panel">
            <div className="panel-heading"><div><span className="eyebrow">GET THINGS DONE</span><h2>{editingId ? "Edit task" : "Create a task"}</h2></div><span className="heading-icon">＋</span></div>
            <form onSubmit={submitTask}>
              <label htmlFor="title">Task title <em>*</em></label>
              <input id="title" name="title" value={form.title} onChange={updateField} placeholder="e.g. Complete React assignment" maxLength="100" required />
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" value={form.description} onChange={updateField} placeholder="Add a few details about this task..." rows="3" maxLength="500" />
              <div className="two-fields">
                <div><label htmlFor="priority">Priority</label><select id="priority" name="priority" value={form.priority} onChange={updateField}><option>Low</option><option>Medium</option><option>High</option></select></div>
                <div><label htmlFor="status">Status</label><select id="status" name="status" value={form.status} onChange={updateField}><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
              </div>
              <label htmlFor="dueDate">Due date <span className="optional">(optional)</span></label>
              <input id="dueDate" type="date" name="dueDate" value={form.dueDate} onChange={updateField} />
              <div className="form-actions">
                {editingId && <button type="button" className="btn secondary" onClick={resetForm}>Cancel</button>}
                <button className="btn primary" type="submit" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "＋ Add task"}</button>
              </div>
            </form>
          </div>

          <div className="panel tasks-panel">
            <div className="tasks-heading"><div><span className="eyebrow">YOUR PRODUCTIVITY</span><h2>Task list <span className="count">{tasks.length}</span></h2></div><button className="refresh-btn" onClick={fetchTasks} title="Refresh tasks">↻</button></div>
            <div className="filters">
              <input className="search-input" value={search} onChange={e => setSearch(e.target.value)} placeholder="⌕  Search tasks..." aria-label="Search tasks" />
              <select aria-label="Filter by status" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option value="All">All status</option><option>Pending</option><option>In Progress</option><option>Completed</option></select>
              <select aria-label="Filter by priority" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}><option value="All">All priority</option><option>Low</option><option>Medium</option><option>High</option></select>
            </div>
            {loading ? <div className="empty-state"><div className="loader"></div><p>Loading your tasks...</p></div> :
              tasks.length === 0 ? <div className="empty-state"><div className="empty-icon">▤</div><h3>No tasks found</h3><p>Add a task or change your filters to see your work here.</p></div> :
              <div className="task-list">{tasks.map(task => <article className="task-card" key={task._id}>
                <div className="task-main">
                  <div className="task-title-row"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div>
                  {task.description && <p className="task-description">{task.description}</p>}
                  <div className="task-meta">{task.dueDate && <span>▣ {new Date(task.dueDate).toLocaleDateString("en-IN")}</span>}<span className={`status-dot ${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span></div>
                </div>
                <div className="task-actions">
                  <select aria-label={`Change status for ${task.title}`} value={task.status} onChange={e => changeStatus(task, e.target.value)}><option>Pending</option><option>In Progress</option><option>Completed</option></select>
                  <button title="Edit task" aria-label="Edit task" onClick={() => startEdit(task)}>✎</button>
                  <button className="delete-btn" title="Delete task" aria-label="Delete task" onClick={() => deleteTask(task)}>⌫</button>
                </div>
              </article>)}</div>}
          </div>
        </section>
        <footer>TaskFlow <span>•</span> Built with MongoDB, Express, React & Node.js</footer>
      </main>
    </div>
  );
}

function Stat({ label, value, icon, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></div>;
}

export default App;
