import { useSelector, useDispatch } from "react-redux";
import { addToDo, deleteToDo } from "../store/todoSlice";
import { nanoid } from "nanoid";
import { useState } from "react";
import TodoItems from "./TodoItems";
import "../App.css";
function Todo() {
  const todos = useSelector((state) => state.todo.todo);
  const dispatch = useDispatch();
  const [tasks, setTask] = useState("");

  const handleAdd = () => {
    if (tasks.trim()) {
      dispatch(
        addToDo({
          id: nanoid(),
          task: tasks,
          completed: false,
        })
      );

      setTask("");
    }
  };

  return (
    <div className="p-0 z-15 h-[90vh] shadow-[0_4px_12px_rgba(0,0,0,0.15)] bg-sky-600 rounded-2xl">
      <div className="h-full flex flex-col items-center py-5 mx-20 ">
        <div className="flex flex-col items-center mt-5 w-full">
          <h1 className="mb-8 font-semibold font-serif text-3xl  text-white">
            ToDo App
          </h1>

          <div className="flex flex-row items-center rounded-lg h-14 w-1/2">
            <input
              type="text"
              placeholder="Add a new task"
              className="w-4/5 outline-none h-14 p-2 bg-white text-gray-700 mx-4 rounded-lg"
              value={tasks}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={
                (e) => {
                  if(e.key === "Enter"){
                    handleAdd();
                  }
                }
              }
            />
            <button
              className="w-1/5 h-14 p-2 bg-white text-sky-600 font-semibold rounded-lg cursor-pointer"
              onClick={handleAdd}
            >
              Add Task
            </button>
          </div>
        </div>
        <div className="w-1/2 flex flex-col justify-center mt-5">
          {todos.length > 0 && (
            <h2 className="text-white text-center text-xl font-semibold mb-4">
              My Tasks
            </h2>
          )}
          <ul className="w-full max-h-[55vh] overflow-y-auto p-1">
            {todos
              .filter((todo) => todo.task.trim() !== "")
              .map((todo, index) => (
                <TodoItems
                  index={index}
                  text={todo.task}
                  id={todo.id}
                  complete={todo.completed}
                  onDelete={() => dispatch(deleteToDo({ id: todo.id }))}
                />
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Todo;
