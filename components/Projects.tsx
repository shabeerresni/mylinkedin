// Project cards with name, description, and optional external link.
type Project = {
  name: string;
  link?: string;
  description?: string;
};

export function Projects({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((p, idx) => (
        <div key={idx} className="rounded-lg border border-gray-200 p-5 shadow-sm dark:border-gray-800">
          <h3 className="text-lg font-semibold">{p.name}</h3>
          {p.description && <p className="mt-2 text-gray-700 dark:text-gray-300">{p.description}</p>}
          {p.link && (
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              Visit project →
            </a>
          )}
        </div>
      ))}
    </div>
  );
}


