import { createSlice } from "@reduxjs/toolkit";

// array and not a Set because redux wants everything in the store serializable
const onlineUsersSlice = createSlice({
  name: "onlineUsers",
  initialState: [],
  reducers: {
    // whoever is already around when we connect
    setOnlineUsers: (state, action) => {
      return action.payload || [];
    },
    addOnlineUser: (state, action) => {
      if (state.includes(action.payload)) return state;
      return [...state, action.payload];
    },
    removeOnlineUser: (state, action) => {
      return state.filter((id) => id !== action.payload);
    },
    // for logging out or losing the socket, otherwise the dots just stay up
    clearOnlineUsers: () => {
      return [];
    },
  },
});

export const {
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
  clearOnlineUsers,
} = onlineUsersSlice.actions;

export default onlineUsersSlice.reducer;
