// Reusable section wrapper with consistent spacing and entry animation.
import { motion } from 'framer-motion';
import { PropsWithChildren } from 'react';

type SectionProps = PropsWithChildren<{
  id: string;
  title?: string;
}>;

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="py-16">
      <div className="container">
        {title && (
          <h2 className="mb-8 text-2xl font-semibold tracking-tight">
            {title}
          </h2>
        )}
        <motion.div
          // Fade and slide up when scrolled into view
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}


