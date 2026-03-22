import { Item } from "../itemTypes";
import TodoItem from "./TodoItem";

interface TodoListProps {
  items: Item[];
  switchHandle: (theID: number) => void;
}
export default function TodoList({ items, switchHandle }: TodoListProps) {
  const todoItemS = items.map((item: Item) => {
    return <TodoItem key={item.id} item={item} switchHandle={switchHandle} />;
  });

  return <ul className="space-y-3 mb-6">{todoItemS}</ul>;
}
