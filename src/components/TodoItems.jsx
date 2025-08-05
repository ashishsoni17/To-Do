import { useDispatch} from "react-redux";
import { toggleTodo } from "../store/todoSlice";
import marked from "../assets/marked.png";
import unmarked from "../assets/unmarked.png";
import deleteicon from "../assets/delete.png";

function TodoItems({ index, text, id, complete, onDelete }) {
  const dispatch = useDispatch();

  return (
    <li key={id} className="flex items-center justify-between w-full h-14 p-2 shadow-[0_4px_12px_rgba(0,0,0,0.15)] rounded-lg mb-5">
      <div onClick={() => {
        dispatch(toggleTodo({ id }))
      }} 
      className="flex flex-row w-full h-12 items-center gap-3 cursor-pointer" >
      <img src={complete ? marked : unmarked} className="h-6" />
      <p
        className={`text-white font-medium  ${complete ? "line-through" : ""} `}
      >
        {text}
      </p>
      </div>
      <img onClick={onDelete} src={deleteicon}  className="h-8"/>
    </li>
  );
}

export default TodoItems;
