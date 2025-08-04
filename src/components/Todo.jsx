import { useSelector, useDispatch } from "react-redux";
import { addToDo, deleteToDo } from "../store/todoSlice";
import { nanoid } from "nanoid";
import { useState } from "react";
import TodoItems from "./TodoItems";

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
    <div className="flex flex-col items-center ">
      <div className="flex flex-col items-center mt-5 mb-10 w-full">
        <h1 className="mb-8 font-semibold font-serif text-3xl ">ToDo App</h1>

        <div className="flex flex-row items-center border-1 border-gray-300 rounded-lg h-14 w-1/2">
          <input
            type="text"
            placeholder="Add a new task"
            className="flex-1 border-0 outline-none h-14 p-2 text-gray-500"
            value={tasks}
            onChange={(e) => setTask(e.target.value)}
          />
          <button
            className="border-none h-14 bg-orange-500 p-2 text-white rounded-lg cursor-pointer"
            onClick={handleAdd}
          >
            Add Task
          </button>
        </div>
      </div>
      <div className="w-1/2 flex flex-col justify-center mt-5 mb-10 ">
        <ul className="w-full">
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
            ))
          }
        </ul>
      </div>
    </div>
  );
}

export default Todo;
