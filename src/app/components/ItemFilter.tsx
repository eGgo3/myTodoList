interface ItemsFilterProps {
  filter: string;
  setFilter: (theFilter: string) => void;
}

export default function ItemFilter({ filter, setFilter }: ItemsFilterProps) {
  return (
    <div className="flex justify-center gap-2 pt-4 border-t border-gray-100">
      {["All", "Active", "Completed"].map((btnName) => (
        <button
          key={btnName}
          onClick={() => setFilter(btnName)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            filter === btnName
              ? "bg-gray-800 text-white shadow-md"
              : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          }`}
        >
          {btnName}
        </button>
      ))}
    </div>
  );
}
