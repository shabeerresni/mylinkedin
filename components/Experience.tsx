// Vertical timeline list for work experience.
type ExperienceItem = {
  title: string;
  company: string;
  start_date: string;
  end_date: string;
  location?: string;
  description?: string;
};

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative border-s border-gray-200 dark:border-gray-800">
      {items.map((e, idx) => (
        <li key={idx} className="ms-6 mb-10">
          <span className="absolute -start-3 mt-1 h-5 w-5 rounded-full border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900" />
          <h3 className="text-lg font-semibold">
            {e.title} <span className="text-gray-500">@ {e.company}</span>
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {e.start_date} – {e.end_date} {e.location ? `• ${e.location}` : ''}
          </p>
          {e.description && (
            <p className="mt-2 text-gray-700 dark:text-gray-300">{e.description}</p>
          )}
        </li>
      ))}
    </ol>
  );
}


