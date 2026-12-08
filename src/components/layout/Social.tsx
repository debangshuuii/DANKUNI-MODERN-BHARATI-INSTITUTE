import { school } from "@/config/school";

const icons: Record<string, JSX.Element> = {
  instagram: <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8c-.1-1.5-.4-2.8-1.5-3.9S17.1 2.7 15.6 2.6C14.1 2.5 9.9 2.5 8.4 2.6 6.9 2.7 5.6 3 4.5 4.1S3.1 6.5 3 8c-.1 1.5-.1 5.7 0 7.2.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.7.1 7.2 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-5.7 0-7.2Zm-2 9.1a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4A3 3 0 0 1 5 17.1c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 4.9c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 6.6c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.2Z" />,
  facebook: <path d="M14 13.5h2.5l1-4H14v-2c0-1 0-2 2-2h1.5V2.1A21 21 0 0 0 14.6 2C12 2 10 3.6 10 6.6v2.9H7v4h3V22h4v-8.5Z" />,
  youtube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
  linkedin: <path d="M6.9 21H3.2V9h3.7v12ZM5 7.4A2.2 2.2 0 1 1 5 3a2.2 2.2 0 0 1 0 4.4ZM21 21h-3.7v-5.8c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V21H9.4V9H13v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.5 4.4 5.6V21Z" />,
  x: <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />,
};
const labels: Record<string, string> = { instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", linkedin: "LinkedIn", x: "X (Twitter)" };

export function hasSocial() {
  return Object.values(school.social).some(Boolean);
}

export function SocialLinks({ className = "", light = false }: { className?: string; light?: boolean }) {
  const entries = Object.entries(school.social).filter(([, url]) => url);
  if (!entries.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {entries.map(([k, url]) => (
        <li key={k}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${labels[k]} (opens in new tab)`}
            className={`grid h-10 w-10 place-items-center border transition-colors ${light ? "border-ivory/20 text-ivory/80 hover:border-accent hover:text-accent" : "border-line text-brand hover:border-brand"}`}
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">{icons[k]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
