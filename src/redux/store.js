import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import ProjectSlice from "./projectSlice";
import filterSlice from "./filterSlice";
const store = configureStore({
  reducer: {
    auth: authSlice,
    projects: ProjectSlice,
    filter: filterSlice,
  },
});
export default store;
