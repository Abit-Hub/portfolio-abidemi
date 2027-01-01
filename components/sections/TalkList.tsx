import type { Talk } from "../../lib/data/talks";

export default function TalkList({ talks }: { talks: Talk[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {talks.map((talk) => (
        <li key={`${talk.date}-${talk.event}`} className="grid gap-1 py-5 md:grid-cols-[11rem_1fr] md:gap-6">
          <span className="font-mono text-sm text-muted">{talk.date}</span>
          <span>
            <span className="font-medium">{talk.event}</span>
            <span className="block text-muted">{talk.role}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
