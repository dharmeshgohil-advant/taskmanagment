import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: JSON.parse(localStorage.getItem("projects")) || [],
};

const ProjectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    addProject(state, action) {
      const newProject = {
        ...action.payload,
        tasks: [],
      };

      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      allProjects.push(newProject);

      localStorage.setItem("projects", JSON.stringify(allProjects));

      state.projects = allProjects;
    },

    removeProject(state, action) {
      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      const updated = allProjects.filter(
        (p) => p.project_id !== action.payload,
      );

      localStorage.setItem("projects", JSON.stringify(updated));
      state.projects = updated;
    },

    editProject(state, action) {
      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      const project = allProjects.find(
        (p) => p.project_id === action.payload.project_id,
      );

      if (!project) return;

      project.project_name = action.payload.project_name;
      project.description = action.payload.description;

      localStorage.setItem("projects", JSON.stringify(allProjects));
      state.projects = allProjects;
    },

    addTask(state, action) {
      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      const project = allProjects.find(
        (p) => p.project_id === action.payload.project_id,
      );

      if (!project) return;

      if (!project.tasks) project.tasks = [];

      project.tasks.push(action.payload.task);

      localStorage.setItem("projects", JSON.stringify(allProjects));
      state.projects = allProjects;
    },

    RemoveTask(state, action) {
      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      const project = allProjects.find(
        (p) => p.project_id === Number(action.payload.task.project_id),
      );

      if (!project) return;

      project.tasks = project.tasks.filter(
        (t) => t.task_id !== action.payload.task.task_id,
      );

      localStorage.setItem("projects", JSON.stringify(allProjects));
      state.projects = allProjects;
    },

    EditTask(state, action) {
      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      const project = allProjects.find(
        (p) => p.project_id === Number(action.payload.updatedTask.project_id),
      );

      if (!project) return;

      const task = project.tasks.find(
        (t) => t.task_id === action.payload.updatedTask.task_id,
      );

      if (!task) return;

      Object.assign(task, action.payload.updatedTask);

      localStorage.setItem("projects", JSON.stringify(allProjects));
      state.projects = allProjects;
    },

    loadUserProjects(state, action) {
      const userId = action.payload;

      const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

      state.projects = allProjects.filter((p) => p.user_id === userId);
    },
    moveTask(state, action) {
      const { taskId, sourceProjectId, newStatus } = action.payload;

      // 🔥 Ensure correct types
      const taskIdNum = Number(taskId);
      const projectIdNum = Number(sourceProjectId);

      // 🔥 Find project from Redux state (NOT localStorage first)
      const project = state.projects.find((p) => p.project_id === projectIdNum);

      if (!project) {
        console.log("❌ Project not found");
        return;
      }

      // 🔥 Find task
      const task = project.tasks.find((t) => t.task_id === taskIdNum);

      if (!task) {
        console.log("❌ Task not found");
        return;
      }

      // ✅ Update status
      task.status = newStatus;

      // 🔥 Sync to localStorage AFTER state update
      localStorage.setItem("projects", JSON.stringify(state.projects));
    },
  },
});

export const projectActions = ProjectSlice.actions;
export default ProjectSlice.reducer;
