//TodoItem组件只负责item条目的渲染，不涉及任何逻辑操作
import { useContext } from "react";
import { Item } from "../itemTypes";
import { DeleteContext } from "../DeleteContext";
interface TodoItemProps {
  item: Item;
  switchHandle: (theID: number) => void;
}

export default function TodoItem({ item, switchHandle }: TodoItemProps) {
  const delFunc = useContext(DeleteContext);

  return (
    <li>
      <div className="TodoItem">
        <span
          style={{ textDecoration: item.isCompleted ? "line-through" : "none" }}
        >
          {item.text}
        </span>
        <button onClick={() => switchHandle(item.id)}>Switch</button>
        <button onClick={() => delFunc(item.id)}>Delete</button>
      </div>
    </li>
  );
}
