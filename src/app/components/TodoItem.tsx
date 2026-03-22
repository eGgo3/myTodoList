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
    <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition-shadow group">
      <span
        className={`flex-1 text-lg transition-colors ${
          item.isCompleted ? "text-gray-400 line-through" : "text-gray-700"
        }`}
      >
        {item.text}
      </span>

      <div className="flex gap-2 ml-4">
        <button
          onClick={() => switchHandle(item.id)}
          className="px-3 py-1.5 text-sm font-medium text-emerald-600 bg-emerald-100 rounded-lg hover:bg-emerald-200 transition-colors"
        >
          {item.isCompleted ? "Undo" : "Done"}
        </button>
        <button
          onClick={() => delFunc(item.id)}
          className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-100 rounded-lg hover:bg-red-200 opacity-60 hover:opacity-100 transition-opacity"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
