// Simple card grid for education credentials.
type EducationItem = {
  institution: string;
  degree?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
};

export function Education({ items }: { items: EducationItem[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {items.map((ed, idx) => (
        <div key={idx} className="rounded-lg border border-gray-200 p-5 shadow-sm dark:border-gray-800">
          <h3 className="text-lg font-semibold">{ed.institution}</h3>
          {ed.degree && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{ed.degree}</p>}
          {(ed.startDate || ed.endDate) && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {ed.startDate} {ed.endDate ? `– ${ed.endDate}` : ''}
            </p>
          )}
          {ed.description && <p className="mt-2 text-gray-700 dark:text-gray-300">{ed.description}</p>}
        </div>
      ))}
    </div>
  );
}


