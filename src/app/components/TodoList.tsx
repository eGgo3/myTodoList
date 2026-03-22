import { Item } from "../itemTypes";
import TodoItem from "./TodoItem";

interface TodoListProps {
  items: Item[];
  switchHandle: (theID: number) => void;
}
export default function TodoList({ items, switchHandle }: TodoListProps) {
  const todoItemS = items.map((item: Item) => {
    //key 必须挂在 map() 直接返回的最外层元素上，而不是组件内部的<li>上
    return <TodoItem key={item.id} item={item} switchHandle={switchHandle} />;
  });

  return (
    <div className="TodoList">
      <ul>{todoItemS}</ul>
    </div>
  );
}
