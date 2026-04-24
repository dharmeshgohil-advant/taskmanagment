import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./components/pages/LoginPage";
import SignUpPage from "./components/pages/SignUpPage";
import HomePage from "./components/pages/HomePage";
import Dashboard from "./components/pages/Dashboard";
import NewTask from "./components/pages/NewTask";

const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignUpPage /> },

  {
    path: "/",
    element: <HomePage />,
    children: [
      { index: true, element: <Dashboard /> },

      { path: "task/:project_id", element: <NewTask /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
