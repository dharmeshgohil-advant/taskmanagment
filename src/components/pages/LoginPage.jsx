import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authActions } from "../../redux/authSlice.js";
import { projectActions } from "../../redux/projectSlice";
import { Navigate, useNavigate } from "react-router-dom";

import LoginForm from "../LoginForm.jsx";

export default function LoginPage() {
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.users);
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  if (isAuth) {
    return <Navigate to="/" />;
  }

  function HandleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    const user = userData.find(
      (user) => user.email === data.email && user.password === data.password,
    );

    if (user) {
      dispatch(authActions.logIn(user));

      dispatch(projectActions.loadUserProjects(user.user_id));

      navigate("/");
    } else {
      setError("invalid credentials");
    }
  }

  return <LoginForm HandleSubmit={HandleSubmit} error={error} />;
}
