import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { projectActions } from "../../redux/projectSlice";
import { useParams, useLocation } from "react-router-dom";

export default function NewTask({ onClose, selectedProjectId }) {
  const dispatch = useDispatch();
  const { project_id } = useParams();
  const location = useLocation();

  const editTask = location.state?.task;

  const finalProjectId = selectedProjectId || Number(project_id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("To Do");
  const [priority, setPriority] = useState("low");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setStatus(editTask.status);
      setPriority(editTask.priority);
      setDueDate(editTask.dueDate);
    }
  }, [editTask]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    if (editTask) {
      dispatch(
        projectActions.EditTask({
          updatedTask: {
            ...editTask,
            title,
            description,
            status,
            priority,
            dueDate,
          },
        }),
      );
    } else {
      const newTask = {
        project_id: Number(finalProjectId),
        task_id: Date.now(),
        title,
        description,
        status,
        priority,
        dueDate,
      };

      dispatch(
        projectActions.addTask({
          project_id: Number(finalProjectId),
          task: newTask,
        }),
      );
    }

    onClose();
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-999 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl"
      >
        <h2 className="mb-3 text-lg font-bold">
          {editTask ? "Edit Task" : "New Task"}
        </h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-2 w-full rounded border p-2"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mb-2 w-full rounded border p-2"
        />

        <input
          type="date"
          value={dueDate || ""}
          onChange={(e) => setDueDate(e.target.value)}
          className="mb-2 w-full rounded border p-2"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="mb-2 w-full rounded border p-2"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="mb-2 w-full rounded border p-2"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <div className="mt-3 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded bg-gray-300 px-3 py-1"
          >
            Cancel
          </button>

          <button className="rounded bg-blue-500 px-4 py-2 text-white">
            {editTask ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
