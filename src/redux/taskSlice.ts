import { createSlice } from "@reduxjs/toolkit";

interface Task {
  taskTitle: string;
  isCompleted: boolean;
}

const initialState: Task[] = [
  { taskTitle: "Task 2", isCompleted: false },
  { taskTitle: "Task 3", isCompleted: true },
  { taskTitle: "Task 1", isCompleted: false },
];

export const taskSlice = createSlice({
  name: "task",
  initialState, 
  reducers: {
    setTask: (state, action) => {
      state.push(action.payload);
    },
    setCompleted: (state, action) => {
      state[action.payload].isCompleted = !state[action.payload].isCompleted;
    },
    deleteTask: (state, action) => {
      state.splice(action.payload, 1);
    },
  },
});


export const { setTask, deleteTask, setCompleted } = taskSlice.actions;

export default taskSlice.reducer;
