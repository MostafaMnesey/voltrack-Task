
import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: [],
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);
    
    },
    findUser: (state, action) => {
       
        
      return state.find((user) => user.id === action.payload);
    },
  },
});

export const userReducer = usersSlice.reducer;
export const { addUser, findUser } = usersSlice.actions;
