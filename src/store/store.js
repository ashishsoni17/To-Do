import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./todoSlice";

const loadFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem("todo");
    if (serializedState === null) {
        return undefined;
    }
    return JSON.parse(serializedState); 
    } catch (err) {
        return undefined;
    }
};

const saveToLocalStorage = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem("todo", serializedState);
    }
    catch (err) {
        console.error("Could not save state", err);
    }
}


const preloadedState = loadFromLocalStorage() || { todo: [] };


const store = configureStore( {
    reducer: {
        todo : todoReducer
    },
    preloadedState,
});

store.subscribe(() => {
    saveToLocalStorage(store.getState());
    }
);

export default store;