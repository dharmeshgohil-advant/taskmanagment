import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchValue: "",
  statusFilter: "ALL",
  priorityFilter: "ALL",
  sortBy: "NEWEST", // NEWEST | OLDEST | PRIORITY | DUEDATE
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearchValue(state, action) {
      state.searchValue = action.payload;
    },

    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },

    setPriorityFilter(state, action) {
      state.priorityFilter = action.payload;
    },

    setSortBy(state, action) {
      state.sortBy = action.payload;
    },

    clearFilters(state) {
      state.searchValue = "";
      state.statusFilter = "ALL";
      state.priorityFilter = "ALL";
      state.sortBy = "NEWEST";
    },
  },
});

export const FilterSortingAction = filterSlice.actions;
export default filterSlice.reducer;
