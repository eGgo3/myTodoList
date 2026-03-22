import { useState } from "react";

interface AddItemProps {
  AddHandle: (theText: string) => void;
}

export default function AddItem({ AddHandle }: AddItemProps) {
  //InputState
  const [inputText, setInputText] = useState("");

  function submitFunc() {
    if (inputText.trim() === "") {
      setInputText("");
      return;
    }
    AddHandle(inputText);
    setInputText("");
  }

  return (
    <div className="AddItem">
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button onClick={submitFunc}>Submit</button>
    </div>
  );
}
