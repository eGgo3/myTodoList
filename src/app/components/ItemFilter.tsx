interface ItemsFilterProps {
  setFilter: (theFilter: string) => void;
}

export default function ItemFilter({ setFilter }: ItemsFilterProps) {
  return (
    <div className="ItemFilter">
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Active")}>Active</button>
      <button onClick={() => setFilter("Completed")}>Completed</button>
    </div>
  );
}
