import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { authActions } from "../redux/authSlice";
import { useDispatch } from "react-redux";
import ProjectList from "./ProjectList";

export default function SideBar({
  isOpen,
  setSelectedProjectId,
  selectedProjectId,
  setEditProject,
  setSideBarOpen,
}) {
  const dispatch = useDispatch();

  function handleLogOut() {
    dispatch(authActions.logOut());
  }

  function handleDashboardClick() {
    setSelectedProjectId(null);
    setSideBarOpen(false);
  }

  return (
    <div
      className={`${isOpen ? "translate-x-0" : "-translate-x-full"} fixed top-0 left-0 z-50 flex h-screen w-64 transform flex-col border-r border-white bg-stone-700 transition-transform duration-300 lg:static lg:flex lg:translate-x-0`}
    >
      <div className="flex h-16 items-center justify-center border-b border-white">
        <h1 className="text-2xl font-bold text-white">Dharmesh</h1>
      </div>

      <div>
        <p className="mt-5 ml-3 text-sm font-bold text-white">Menu</p>

        <ul className="text-white">
          <li
            onClick={handleDashboardClick}
            className={`cursor-pointer px-5 py-2 ${
              selectedProjectId === null
                ? "bg-amber-300 text-black"
                : "hover:bg-amber-300 hover:text-black"
            }`}
          >
            Dashboard
          </li>
        </ul>
      </div>

      <div>
        <p className="mt-5 ml-3 font-bold text-white">Projects</p>

        <ProjectList
          setSelectedProjectId={(id) => {
            setSelectedProjectId(id);
            setSideBarOpen(false);
          }}
          selectedProjectId={selectedProjectId}
          setEditProject={setEditProject}
        />
      </div>

      <div className="mt-auto border-t border-white p-3">
        <button
          onClick={handleLogOut}
          className="flex items-center gap-2 text-amber-400"
        >
          <FontAwesomeIcon icon={faArrowRightFromBracket} />
          Log Out
        </button>
      </div>
    </div>
  );
}
