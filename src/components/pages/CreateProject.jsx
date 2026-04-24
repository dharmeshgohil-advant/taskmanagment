import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { projectActions } from "../../redux/projectSlice";

export default function CreateProject({ project, onClose }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.currentUser);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (project) {
      setName(project.project_name);
      setDescription(project.description);
    }
  }, [project]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !description.trim()) return;

    if (project) {
      dispatch(
        projectActions.editProject({
          project_id: project.project_id,
          project_name: name,
          description,
        }),
      );
    } else {
      dispatch(
        projectActions.addProject({
          project_id: Date.now(),
          project_name: name,
          description,
          user_id: currentUser.user_id,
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
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl bg-stone-800 p-6 text-white shadow-xl"
      >
        <h2 className="mb-4 text-xl font-semibold">
          {project ? "Edit Project" : "Create Project"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project Name"
            className="rounded-lg bg-gray-100 px-3 py-2 text-black outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="rounded-lg bg-gray-100 px-3 py-2 text-black outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button className="rounded-lg bg-blue-500 px-4 py-2 hover:bg-blue-600">
              {project ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
