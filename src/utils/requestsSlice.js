import { createSlice } from "@reduxjs/toolkit";

const requestsSlice = createSlice({
  name: "requests",
  initialState: [],
  reducers: {
    addRequests: (state, action) => {
      return action.payload;
    },
    removeRequest: (state, action) => {
      const newArray = state.filter(
        (request) => request._id !== action.payload,
      );
      return newArray;
    },
  },
});

export const { addRequests, removeRequest } = requestsSlice.actions;

export default requestsSlice.reducer;
