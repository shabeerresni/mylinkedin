// Contact buttons for LinkedIn, GitHub, and Email using lucide icons.
import { Mail, Github, Linkedin } from 'lucide-react';

type SocialLinks = {
  linkedIn?: string;
  github?: string;
  email?: string;
};

export function Contact({ links }: { links: SocialLinks }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {links.linkedIn && (
        <a
          href={links.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800"
        >
          <Linkedin size={16} /> LinkedIn
        </a>
      )}
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800"
        >
          <Github size={16} /> GitHub
        </a>
      )}
      {links.email && (
        <a
          href={`mailto:${links.email}`}
          className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800"
        >
          <Mail size={16} /> Email
        </a>
      )}
    </div>
  );
}


