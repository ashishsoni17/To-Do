import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todo : [
        {
            id: 1,
            task: "",
            completed: false
        }
    ]
}

const todoSlice = createSlice({
    name : "todo",
    initialState,
    reducers : {
        
        addToDo : (state,action) => {
            state.todo.push(action.payload);
        },
        deleteToDo : (state, action) => {
            state.todo = state.todo.filter( (todo) => {
                return todo.id !== action.payload.id;
            } )
        },
        toggleTodo : (state, action) => {
            const todo = state.todo.find((todo) => {
                return todo.id === action.payload.id
            })
            if(todo){
                todo.completed = !todo.completed;
            }
        },
    }
})

export const { addToDo, deleteToDo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer;