// Render skills as pill badges, wrapping across lines.
export function Skills({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((s, idx) => (
        <span
          key={idx}
          className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-sm shadow-sm dark:border-gray-800 dark:bg-gray-900"
        >
          {s}
        </span>
      ))}
    </div>
  );
}


