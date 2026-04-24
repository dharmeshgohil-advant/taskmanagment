import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useOutletContext } from "react-router-dom";
import TaskCard from "../TaskCard";
import { FilterSortingAction } from "../../redux/filterSlice";
import { projectActions } from "../../redux/projectSlice";

export default function Taskpresenter({ view }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector((state) => state.auth.currentUser);
  const { selectedProjectId } = useOutletContext() || {};

  const { searchValue, statusFilter, priorityFilter, sortBy } = useSelector(
    (state) => state.filter,
  );

  const projects = useSelector((state) =>
    state.projects.projects.filter((p) => p.user_id === currentUser?.user_id),
  );

  const selectedId = selectedProjectId ? Number(selectedProjectId) : null;

  const selectedProject = projects.find((p) => p.project_id === selectedId);

  let allTasks =
    selectedId && selectedProject
      ? selectedProject.tasks || []
      : projects.flatMap((p) => p.tasks || []);

  let filteredTasks = allTasks.filter((task) => {
    const matchSearch = task.title
      .toLowerCase()
      .includes(searchValue.toLowerCase());

    const matchStatus = statusFilter === "ALL" || task.status === statusFilter;

    const matchPriority =
      priorityFilter === "ALL" || task.priority === priorityFilter;

    return matchSearch && matchStatus && matchPriority;
  });

  const priorityOrder = { high: 3, medium: 2, low: 1 };

  if (sortBy === "NEWEST") {
    filteredTasks.sort((a, b) => b.task_id - a.task_id);
  } else if (sortBy === "OLDEST") {
    filteredTasks.sort((a, b) => a.task_id - b.task_id);
  } else if (sortBy === "PRIORITY") {
    filteredTasks.sort(
      (a, b) => priorityOrder[b.priority] - priorityOrder[a.priority],
    );
  } else if (sortBy === "DUEDATE") {
    filteredTasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  const todo = filteredTasks.filter((t) => t.status === "To Do");
  const progress = filteredTasks.filter((t) => t.status === "In Progress");
  const done = filteredTasks.filter((t) => t.status === "Completed");

  function handleDrop(taskData, status) {
    dispatch(
      projectActions.moveTask({
        taskId: taskData.task_id,
        sourceProjectId: taskData.project_id,
        newStatus: status,
      }),
    );
  }

  return (
    <div className="flex flex-col rounded-2xl bg-stone-700 p-4 text-white">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">
          {selectedId ? "Project Tasks" : "All Tasks"}
        </h2>

        <div className="flex items-center gap-2">
          {selectedId && (
            <button
              onClick={() => navigate(`/task/${selectedId}`)}
              className="rounded bg-blue-500 px-3 py-1 text-sm hover:bg-blue-600"
            >
              + Task
            </button>
          )}

          <select
            onChange={(e) =>
              dispatch(FilterSortingAction.setStatusFilter(e.target.value))
            }
            className="rounded-md bg-stone-800 px-2 py-1 text-sm"
          >
            <option value="ALL">All Status</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            onChange={(e) =>
              dispatch(FilterSortingAction.setPriorityFilter(e.target.value))
            }
            className="rounded-md bg-stone-800 px-2 py-1 text-sm"
          >
            <option value="ALL">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            onChange={(e) =>
              dispatch(FilterSortingAction.setSortBy(e.target.value))
            }
            className="rounded-md bg-stone-800 px-2 py-1 text-sm"
          >
            <option value="NEWEST">Newest</option>
            <option value="OLDEST">Oldest</option>
            <option value="PRIORITY">Priority</option>
            <option value="DUEDATE">Due Date</option>
          </select>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Column
            title="To Do"
            tasks={todo}
            navigate={navigate}
            onDrop={handleDrop}
          />
          <Column
            title="In Progress"
            tasks={progress}
            navigate={navigate}
            onDrop={handleDrop}
          />
          <Column
            title="Completed"
            tasks={done}
            navigate={navigate}
            onDrop={handleDrop}
          />
        </div>
      ) : (
        <ListView tasks={filteredTasks} onDrop={handleDrop} />
      )}
    </div>
  );
}

function Column({ title, tasks, navigate, onDrop }) {
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const raw = e.dataTransfer.getData("task");
        if (!raw) return;
        const data = JSON.parse(raw);
        onDrop(data, title);
      }}
      className="flex max-h-[70vh] flex-col rounded-lg bg-gray-200 p-3 text-black dark:bg-gray-800 dark:text-white"
    >
      <h3 className="mb-2 text-center font-semibold">{title}</h3>

      <div className="flex flex-col gap-2 overflow-y-auto">
        {tasks.map((task) => (
          <div
            key={task.task_id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("task", JSON.stringify(task));
              e.dataTransfer.effectAllowed = "move";
            }}
          >
            <TaskCard
              task={task}
              onEdit={() =>
                navigate(`/task/${task.project_id}`, { state: { task } })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ListView({ tasks, onDrop }) {
  const [dragOverSection, setDragOverSection] = useState(null);

  const normalize = (status) => status?.toLowerCase().replace(/\s/g, "");

  const groupedTasks = {
    "To Do": tasks.filter((t) => normalize(t.status) === "todo"),
    "In Progress": tasks.filter((t) => normalize(t.status) === "inprogress"),
    Completed: tasks.filter((t) => normalize(t.status) === "completed"),
  };

  return (
    <div className="overflow-hidden rounded-lg bg-white text-black dark:bg-gray-800 dark:text-white">
      <table className="w-full table-fixed border-collapse">
        <thead className="bg-gray-200 dark:bg-gray-700">
          <tr className="text-sm font-semibold">
            <th className="w-[40%] p-2 text-left">Task</th>
            <th className="w-[20%] p-2 text-left">Status</th>
            <th className="w-[20%] p-2 text-left">Priority</th>
            <th className="w-[15%] p-2 text-left">Date</th>
            <th className="w-[5%]"></th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(groupedTasks).map(([status, items]) => {
            const isActive = dragOverSection === status;

            return (
              <React.Fragment key={status}>
                <tr
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverSection(status);
                  }}
                  onDragLeave={() => setDragOverSection(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    const raw = e.dataTransfer.getData("task");
                    if (!raw) return;
                    const data = JSON.parse(raw);
                    onDrop(data, status);
                    setDragOverSection(null);
                  }}
                  className={`transition ${
                    isActive
                      ? "bg-blue-100 dark:bg-blue-900"
                      : "bg-gray-100 dark:bg-gray-900"
                  }`}
                >
                  <td colSpan="5" className="p-2 font-semibold">
                    {status}
                  </td>
                </tr>

                {items.map((task) => (
                  <tr
                    key={task.task_id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("task", JSON.stringify(task));
                      e.dataTransfer.effectAllowed = "move";
                    }}
                    className="border-t hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td className="p-2">{task.title}</td>
                    <td>{status}</td>
                    <td>{task.priority}</td>
                    <td>{task.dueDate || "-"}</td>
                    <td className="text-center">⋮</td>
                  </tr>
                ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
