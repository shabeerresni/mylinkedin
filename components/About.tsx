// About section: splits the long about text by newlines into paragraphs.
type Props = { about: string };

export function About({ about }: Props) {
  return (
    <div className="prose prose-zinc max-w-none dark:prose-invert">
      {about.split('\n').map((p, i) => (
        <p key={i} className="leading-relaxed">{p}</p>
      ))}
    </div>
  );
}


