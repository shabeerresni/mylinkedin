// Hero section: name, headline, location, call-to-action, and optional photo.
import Image from 'next/image';

type Props = {
  name: string;
  headline: string;
  location: string;
  photoUrl?: string;
};

export function Hero({ name, headline, location, photoUrl }: Props) {
  return (
    <div className="container grid gap-8 py-16 md:grid-cols-[1fr,280px] md:items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{name}</h1>
        <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">{headline}</p>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{location}</p>
        <div className="mt-6">
          <a href="#contact" className="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
            Get in touch
          </a>
        </div>
      </div>
      {photoUrl && (
        <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full border border-gray-200 shadow-sm dark:border-gray-800 md:h-64 md:w-64">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* Use <img> for external URL to avoid next/image domain config */}
          <img src={photoUrl} alt={`${name} photo`} className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  );
}


