/** Heading whose words rise from a clipped line when scrolled into view (see Motion.tsx). */
export default function Kinetic({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h2" | "h3"; className?: string }) {
  const words = text.split(" ");
  return (
    <Tag data-kinetic className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="split-line">
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
