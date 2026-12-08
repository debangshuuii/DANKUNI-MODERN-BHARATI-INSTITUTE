import { Fragment } from "react";

/**
 * Renders a string, visually marking any [PLACEHOLDER] segments so editors can
 * spot unverified content at a glance. Safe for server and client components.
 */
export function T({ children }: { children: string | null | undefined }) {
  if (!children) return null;
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? (
          <span key={i} className="ph" title="Editable placeholder — replace with verified information">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
