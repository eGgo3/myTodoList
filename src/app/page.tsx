"use client";
import { useState } from "react";
import AddItem from "./components/AddItem";
import ItemFilter from "./components/ItemFilter";
import TodoList from "./components/TodoList";
import { Item } from "./itemTypes";
import { DeleteContext } from "./DeleteContext";

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState("All");

  function displayItems(): Item[] {
    if (filter === "All") return items;
    if (filter === "Active") return items.filter((item) => !item.isCompleted);
    return items.filter((item) => item.isCompleted);
  }

  function addItems(theText: string) {
    const newItem: Item = { id: Date.now(), text: theText, isCompleted: false };
    setItems([...items, newItem]);
  }

  function deleteItem(theID: number) {
    const newItems: Item[] = items.filter((item) => item.id !== theID);
    setItems(newItems);
  }

  function switchItem(theID: number) {
    const newItems: Item[] = items.map((item) => {
      if (item.id === theID) return { ...item, isCompleted: !item.isCompleted };
      return item;
    });
    setItems(newItems);
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-10 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8 tracking-tight">
          eGg3's Todo
        </h1>

        <AddItem AddHandle={addItems} />

        <DeleteContext.Provider value={deleteItem}>
          <TodoList items={displayItems()} switchHandle={switchItem} />
        </DeleteContext.Provider>

        <ItemFilter filter={filter} setFilter={setFilter} />
      </div>
    </div>
  );
}
