import { useState } from "react";
import Welcome from "../Welcome";
import Taskpresenter from "./Taskpresenter";

export default function Dashboard() {
  const [view, setView] = useState("grid");

  return (
    <div className="m-3 space-y-3">
      <Welcome view={view} setView={setView} />
      <Taskpresenter view={view} />
    </div>
  );
}
