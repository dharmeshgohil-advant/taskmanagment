import React, { useState } from "react";
import CreateProject from "./pages/CreateProject";

export default function Welcome({ view, setView }) {
  const [openNewProjectForm, setOpenNewProjectForm] = useState(false);

  return (
    <div className="flex flex-1 items-center justify-between gap-4 rounded-2xl bg-stone-700 p-4 text-white sm:flex-col lg:flex-row">
      <div>
        <h1 className="text-center text-2xl font-bold md:text-left">
          Welcome to the task management app
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setView(view === "grid" ? "list" : "grid")}
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          {view === "grid" ? "List View" : "Grid View"}
        </button>

        <button
          onClick={() => setOpenNewProjectForm(true)}
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        >
          + Create Project
        </button>

        {openNewProjectForm && (
          <CreateProject onClose={() => setOpenNewProjectForm(false)} />
        )}
      </div>
    </div>
  );
}
