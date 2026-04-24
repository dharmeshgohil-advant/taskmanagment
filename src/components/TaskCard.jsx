import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen } from "@fortawesome/free-solid-svg-icons";
import { useDispatch } from "react-redux";
import { projectActions } from "../redux/projectSlice";

export default function TaskCard({ task, onEdit }) {
  const dispatch = useDispatch();

  if (!task) return null;

  function handleDelete() {
    dispatch(projectActions.RemoveTask({ task }));
  }

  const priorityColor = {
    low: "bg-green-400 text-black",
    medium: "bg-yellow-400 text-black",
    high: "bg-red-500 text-white",
  };

  return (
    <div className="group relative w-auto rounded-lg bg-white p-3 shadow-md transition hover:shadow-lg dark:bg-stone-700 dark:text-white">
      <div className="absolute top-2 right-2 hidden gap-2 group-hover:flex">
        <button
          onClick={() => onEdit?.(task)}
          className="text-blue-500 hover:text-blue-700"
        >
          <FontAwesomeIcon icon={faPen} />
        </button>

        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700"
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>

      <p className="font-semibold">{task.title}</p>

      <p className="text-sm text-gray-500 dark:text-gray-300">
        {task.description}
      </p>

      <span className="mt-2 inline-block rounded bg-amber-300 px-2 py-1 text-xs font-medium text-black">
        {task.status}
      </span>

      <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
        📅 {task.dueDate || "No date"}
      </p>

      <span
        className={`mt-2 inline-block rounded px-2 py-1 text-xs font-semibold ${
          priorityColor[task.priority] || "bg-gray-300 text-black"
        }`}
      >
        {task.priority}
      </span>
    </div>
  );
}
