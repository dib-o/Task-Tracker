import { useState, useEffect } from "react";
import "./App.css";

type Task = {
  task: string;
  priority: string;
  status: boolean;
  time: string;
};

const App = () => {
  const [task, setTask] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState(false);
  const [priority, setPriority] = useState("Low");

  const [tasks, setTasks] = useState<Task[]>([]);

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editTaskName, setEditTaskName] = useState<string>(task);
  const [editStatus, setEditStatus] = useState<boolean>(status);
  const [editPriority, setEditPriority] = useState<string>(priority);
  const [editTime, setEditTime] = useState<string>(time);

  const [addStatus, setAddStatus] = useState(false);
  const [details, setDetails] = useState(false);

  const lowTasks = tasks.filter((t) => t.priority === "Low");
  const mediumTasks = tasks.filter((t) => t.priority === "Medium");
  const highTasks = tasks.filter((t) => t.priority === "High");
  const completedTasks = tasks.filter((t) => t.status);
  const inprogressTasks = tasks.filter((t) => !t.status);
  const overdueTasks = tasks.filter(
    (t) => new Date(t.time) < new Date() && !t.status
  );
  const upcommingTasks = tasks.filter(
    (t) => new Date(t.time) > new Date() && !t.status
  );

  const [numD, setNumD] = useState(0);

  const categories: Task[][] = [
    tasks,
    lowTasks,
    mediumTasks,
    highTasks,
    completedTasks,
    inprogressTasks,
    overdueTasks,
    upcommingTasks,
  ];

  const categoriesString = [
    "All",
    "Low Priority",
    "Medium Priority",
    "High Priority",
    "Completed",
    "In-progress",
    "Overdue",
    "Upcomming",
  ];

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = () => {
    setTasks([...tasks, { task, priority, status, time }]);
    resetTask();
  };

  const resetTask = () => {
    setTask("");
    setStatus(false);
    setPriority("Low");
    setTime("");
  };

  const clearTask = () => {
    setTasks([]);
    localStorage.removeItem("tasks");
  };

  const resetCategories = () => {
    setNumD(0);
    setDetails(false);
  };
  const editTask = (
    currentIndex: number,
    currentTask: string,
    currentPriority: string,
    currentStatus: boolean,
    currentTime: string
  ) => {
    setEditIndex(currentIndex);
    setEditTaskName(currentTask);
    setEditPriority(currentPriority);
    setEditStatus(currentStatus);
    setEditTime(currentTime);
  };

  const deleteTask = (currentIndex: number) => {
    setTasks(tasks.filter((_, index) => index !== currentIndex));
  };
  const saveTask = (currentIndex: number) => {
    setTasks(
      tasks.map((t, index) =>
        index === currentIndex
          ? {
              ...t,
              task: editTaskName,
              priority: editPriority,
              status: editStatus,
              time: editTime,
            }
          : t
      )
    );
    cancelEdit();
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditTaskName(task);
    setEditPriority(priority);
    setEditStatus(status);
    setEditTime(time);
  };

  return (
    <div id="home">
      <div id="left-home">
        <div id="title">
          <h1>Task Tracker</h1>
        </div>
        <div id="add-task">
          {addStatus ? (
            <div className="add-task-container">
              <div id="input-field">
                <div className="input-group">
                  <span className="input-group-text" id="visible-addon">
                    Task Name
                  </span>
                  <input
                    type="text"
                    value={task}
                    maxLength={20}
                    className="form-control"
                    placeholder="Enter a task"
                    aria-label="Enter a task"
                    aria-describedby="visible-addon"
                    onChange={(e) => setTask(e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control d-none"
                    placeholder="Hidden input"
                    aria-label="Hidden input"
                    aria-describedby="visible-addon"
                  />
                </div>
                <div className="input-group">
                  <span className="input-group-text" id="visible-addon">
                    Deadline
                  </span>
                  <input
                    type="datetime-local"
                    value={time}
                    className="form-control"
                    placeholder="Enter deadline"
                    aria-label="Enter deadline"
                    aria-describedby="visible-addon"
                    onChange={(e) => setTime(e.target.value)}
                  />
                  <input
                    type="datetime-local"
                    className="form-control d-none"
                    placeholder="Hidden input"
                    aria-label="Hidden input"
                    aria-describedby="visible-addon"
                  />
                </div>
              </div>
              <div id="button-field">
                <div className="input-group">
                  <span className="input-group-text" id="visible-addon">
                    Status
                  </span>
                  <button style={{background: "white"}} onClick={() => setStatus(!status)}>
                    {status ? "Completed" : "In-Progress"}
                  </button>
                </div>
                <div className="input-group">
                  <span className="input-group-text" id="visible-addon">
                    Priority
                  </span>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <div id="button2-field">
                <button
                  disabled={
                    !task.trim() && !status && priority === "Low" && time === ""
                  }
                  onClick={resetTask}
                >
                  Reset
                </button>
                <button onClick={clearTask} disabled={tasks.length === 0}>
                  Clear
                </button>
                <button
                  onClick={addTask}
                  disabled={
                    !task.trim() ||
                    tasks.some((t) => t.task.trim() === task.trim()) ||
                    time === "" ||
                    new Date(time) < new Date()
                  }
                >
                  Add
                </button>
                <button onClick={() => setAddStatus(!addStatus)}>Back</button>
              </div>
            </div>
          ) : (
            <div className="add-task-container">
              {!details ? (
                <div id="primary-buttons">
                  <button onClick={() => setAddStatus(!addStatus)}>Add</button>
                  <button onClick={() => setDetails(!details)}>Details</button>
                </div>
              ) : (
                <div></div>
              )}
            </div>
          )}
        </div>
        <div id="task-details">
          {details ? (
            <div className="task-details-container">
              <div className="category">
                <div className="category-title">Task</div>
                <div className="category-content">
                  <button onClick={() => setNumD(0)}>
                    <strong>All</strong>: {tasks.length}
                  </button>
                </div>
              </div>
              <div className="category">
                <div className="category-title">Priority</div>
                <div className="category-content">
                  <button onClick={() => setNumD(1)}>
                    <strong>Low</strong>:{" "}
                    {tasks.filter((t) => t.priority === "Low").length}
                  </button>
                  <button onClick={() => setNumD(2)}>
                    <strong>Medium</strong>:{" "}
                    {tasks.filter((t) => t.priority === "Medium").length}
                  </button>
                  <button onClick={() => setNumD(3)}>
                    <strong>High</strong>:{" "}
                    {tasks.filter((t) => t.priority === "High").length}
                  </button>
                </div>
              </div>
              <div className="category">
                <div className="category-title">Status</div>
                <div className="category-content">
                  <button onClick={() => setNumD(4)}>
                    <strong>Completed</strong>:{" "}
                    {tasks.filter((t) => t.status).length}
                  </button>
                  <button onClick={() => setNumD(5)}>
                    <strong>In-progress</strong>:{" "}
                    {tasks.filter((t) => !t.status).length}
                  </button>
                </div>
              </div>
              <div className="category">
                <div className="category-title">Time</div>
                <div className="category-content">
                  <button onClick={() => setNumD(6)}>
                    <strong>Overdue</strong>:{" "}
                    {
                      tasks.filter(
                        (t) => new Date(t.time) < new Date() && !t.status
                      ).length
                    }
                  </button>
                  <button onClick={() => setNumD(7)}>
                    <strong>Upcomming</strong>:{" "}
                    {
                      tasks.filter(
                        (t) => new Date(t.time) > new Date() && !t.status
                      ).length
                    }
                  </button>
                </div>
              </div>
              <div id="category-back">
                <button onClick={resetCategories}>Back</button>
              </div>
            </div>
          ) : (
            <div></div>
          )}
        </div>
      </div>
      <div id="right-home">
        {tasks.length !== 0 ? (
          <div className="right-home-container">
            <div id="title">
              <h2>List of {categoriesString[numD]} Task</h2>
            </div>
            <div id="list-content">
              <ul>
                {categories[numD].map((t, index) => (
                  <li key={index}>
                    {editIndex !== index ? (
                      <div className="contents">
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Task</strong>
                          </div>
                          <div className="task-value"> {t.task}</div>
                        </div>{" "}
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Priority</strong>
                          </div>
                          <div className="task-value"> {t.priority}</div>{" "}
                        </div>
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Status</strong>
                          </div>
                          <div className="task-value">
                            {t.status ? "Completed" : "In-progress"}
                          </div>
                        </div>
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Deadline</strong>
                          </div>
                          <div className="task-value">
                            {new Date(t.time).toLocaleDateString("en-CA")}
                            <br />
                            {new Date(t.time).toLocaleTimeString([], {
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                        <div className="list-buttons">
                          <button
                            onClick={() =>
                              editTask(
                                index,
                                t.task,
                                t.priority,
                                t.status,
                                t.time
                              )
                            }
                          >
                            Edit
                          </button>
                          <button onClick={() => deleteTask(index)}>
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="contents">
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Task</strong>
                          </div>{" "}
                          <div className="task-value-edit">
                            <div className="task-value">{t.task}</div>
                            <div className="task-edit">
                              <input
                                type="text"
                                maxLength={20}
                                value={editTaskName}
                                placeholder="Edit task name"
                                onChange={(e) =>
                                  setEditTaskName(e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Priority</strong>
                          </div>{" "}
                          <div className="task-value-edit">
                            <div className="task-value">{t.priority}</div>
                            <div className="task-edit">
                              <select
                                value={editPriority}
                                onChange={(e) =>
                                  setEditPriority(e.target.value)
                                }
                              >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Status</strong>
                          </div>
                          <div className="task-value-edit">
                            <div className="task-value">
                              {t.status ? "Completed" : "In-progress"}
                            </div>
                            <div className="task-edit">
                              <button
                                onClick={() => setEditStatus(!editStatus)}
                              >
                                {editStatus ? "Completed" : "In-progress"}
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="task-container">
                          <div className="task-title">
                            <strong>Deadline</strong>
                          </div>
                          <div className="task-value-edit">
                            <div className="task-value">
                              {new Date(t.time).toLocaleDateString("en-CA")}{" "}
                              <br />
                              {new Date(t.time).toLocaleTimeString([], {
                                hour: "numeric",
                                minute: "2-digit",
                              })}
                            </div>
                            <div className="task-edit">
                              <input
                                type="datetime-local"
                                value={editTime}
                                placeholder="Edit deadline"
                                onChange={(e) => setEditTime(e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="list-buttons">
                          <button
                            onClick={() => saveTask(index)}
                            disabled={
                              (editTaskName.trim() === t.task.trim() &&
                                editPriority === t.priority &&
                                editStatus === t.status &&
                                editTime === t.time) ||
                              !editTaskName.trim() ||
                              tasks.some(
                                (t, i) =>
                                  i !== index &&
                                  t.task.trim() === editTaskName.trim()
                              ) ||
                              (new Date(editTime) < new Date() &&
                                editTime !== t.time)
                            }
                          >
                            Save
                          </button>
                          <button onClick={cancelEdit}>Cancel</button>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="right-home-container">
            <h2>There's no task yet</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
