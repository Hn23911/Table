import {createSlice } from "@reduxjs/toolkit";
import { initialStudents } from "../data/initialStudents";

const studentSlice = createSlice({
  name: "students",
  initialState: {
    list: initialStudents,
    editingStudent: null,
  },
  reducers: {
    addStudent: (state, action) => {
      const newId = String(
        Math.max(...state.list.map(s => parseInt(s.id)), 0) + 1
      );
      state.list.push({ ...action.payload, id: newId });
    },
    updateStudent: (state, action) => {
      const index = state.list.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
      state.editingStudent = null;
    },
    deleteStudent: (state, action) => {
      state.list = state.list.filter(s => s.id !== action.payload);
    },
    deleteAllStudents: (state) => {
      state.list = [];
    },
    setEditingStudent: (state, action) => {
      state.editingStudent = action.payload;
    },
    cancelEdit: (state) => {
      state.editingStudent = null;
    }
  }
});

export const { addStudent, updateStudent, deleteStudent, deleteAllStudents, setEditingStudent, cancelEdit } = studentSlice.actions;
export default studentSlice.reducer;