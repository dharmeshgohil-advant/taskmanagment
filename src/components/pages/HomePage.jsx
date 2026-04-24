import { Outlet, useLocation, useNavigate, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import MainHeader from "../MainHeader";
import SideBar from "../SideBar";
import NewTask from "./NewTask";
import { projectActions } from "../../redux/projectSlice";

export default function HomePage() {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const [isSideBarOpen, setSideBarOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const isTaskRoute = location.pathname.includes("/task/");

  useEffect(() => {
    if (currentUser?.user_id) {
      dispatch(projectActions.loadUserProjects(currentUser.user_id));
    }
  }, [currentUser, dispatch]);

  if (!isAuth) return <Navigate to="/login" />;

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <SideBar
        isOpen={isSideBarOpen}
        setSelectedProjectId={setSelectedProjectId}
        selectedProjectId={selectedProjectId}
        setSideBarOpen={setSideBarOpen}
      />

      <div className="flex flex-1 flex-col">
        <MainHeader setSideBarOpen={setSideBarOpen} />

        <div className="flex-1 overflow-y-auto p-4">
          <Outlet context={{ selectedProjectId }} />
        </div>
      </div>

      {isSideBarOpen && (
        <div
          onClick={() => setSideBarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {isTaskRoute && (
        <NewTask
          onClose={() => navigate("/")}
          selectedProjectId={selectedProjectId}
        />
      )}
    </div>
  );
}
