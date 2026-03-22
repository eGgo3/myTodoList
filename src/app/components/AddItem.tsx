import { useState } from "react";

interface AddItemProps {
  AddHandle: (theText: string) => void;
}

export default function AddItem({ AddHandle }: AddItemProps) {
  const [inputText, setInputText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inputText.trim() === "") {
      setInputText("");
      return;
    }
    AddHandle(inputText);
    setInputText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-700"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md"
      >
        Add
      </button>
    </form>
  );
}
