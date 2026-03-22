"use client";
import { useState } from "react";
import AddItem from "./components/AddItem";
import ItemFilter from "./components/ItemFilter";
import TodoList from "./components/TodoList";
import { Item } from "./itemTypes";
import { DeleteContext } from "./DeleteContext";

export default function Home() {
  //整个Items的状态
  const [items, setItems] = useState<Item[]>([]);

  //FilterState: all active completed
  const [filter, setFilter] = useState("All");

  //itemsFilter 相关逻辑 返回最终需要渲染的数据 不能用set方法直接修改items数据本身
  function displayItems(): Item[] {
    if (filter === "All") {
      return items;
    }
    if (filter === "Active") {
      return items.filter((item) => !item.isCompleted);
    }
    return items.filter((item) => item.isCompleted);
  }

  //AddItems 相关逻辑，写在父组件，逻辑对AddItems组件本身保持透明：
  function addItems(theText: string) {
    const newItem: Item = { id: Date.now(), text: theText, isCompleted: false };
    setItems([...items, newItem]);
  }

  //DeleteItem 相关逻辑：
  function deleteItem(theID: number) {
    const newItems: Item[] = items.filter((item) => item.id !== theID);
    setItems(newItems);
  }

  //SwitchItemState 相关逻辑：
  function switchItem(theID: number) {
    const newItems: Item[] = items.map((item) => {
      if (item.id === theID) return { ...item, isCompleted: !item.isCompleted };
      return item;
    });
    setItems(newItems);
  }

  return (
    <div>
      <h1>eGg3's TodoList</h1>
      <AddItem AddHandle={addItems} />
      <DeleteContext.Provider value={deleteItem}>
        <TodoList items={displayItems()} switchHandle={switchItem} />
      </DeleteContext.Provider>
      <ItemFilter setFilter={setFilter} />
    </div>
  );
}
