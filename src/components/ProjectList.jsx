import { useSelector, useDispatch } from "react-redux";
import { projectActions } from "../redux/projectSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen } from "@fortawesome/free-solid-svg-icons";

export default function ProjectList({
  setSelectedProjectId,
  selectedProjectId,
  setEditProject,
}) {
  const projects = useSelector((state) => state.projects.projects);
  const dispatch = useDispatch();

  function handleDelete(e, id) {
    e.stopPropagation();
    dispatch(projectActions.removeProject(id));
  }

  return (
    <ul className="mt-3 flex flex-col gap-2">
      {projects.map((project) => (
        <li
          key={project.project_id}
          onClick={() => setSelectedProjectId(project.project_id)}
          className={`group flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm ${
            selectedProjectId === project.project_id
              ? "bg-amber-300 text-black"
              : "text-white hover:bg-stone-600"
          }`}
        >
          <span>{project.project_name}</span>

          <div className="hidden gap-2 group-hover:flex">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditProject(project);
              }}
              className="text-blue-400"
            >
              <FontAwesomeIcon icon={faPen} />
            </button>

            <button
              onClick={(e) => handleDelete(project.project_id, e)}
              className="text-red-400"
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
