// ============================================================
// RotatingRole — types a role out, holds, deletes, moves on.
//
// Layout stability comes from an invisible sizer: a copy of the
// longest role reserves the full width, and the live text is
// absolutely positioned over it. So the line grows rightward from
// a fixed origin and never reflows — which matters more now than
// it did under monospace, because the display face is
// proportional and the roles are different widths.
//
// The name is the page's <h1>, so this is a <p>: the roles are
// exposed once, in full, to assistive tech via an sr-only run
// rather than streamed a character at a time.
// ============================================================
import { useEffect, useMemo, useState } from "react";

interface RotatingRoleProps {
  roles: string[];
  className?: string;
}

const TYPE_MS = 85;
const DELETE_MS = 40;
const HOLD_MS = 1900;
const GAP_MS = 420;
const REDUCED_CYCLE_MS = 3200;

export default function RotatingRole({ roles, className }: RotatingRoleProps) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  const longest = useMemo(
    () => roles.reduce((a, b) => (b.length > a.length ? b : a), ""),
    [roles]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Typewriter loop.
  useEffect(() => {
    if (reduced) return;

    const current = roles[index];
    const atEnd = !deleting && count === current.length;
    const atStart = deleting && count === 0;
    const delay = atEnd ? HOLD_MS : atStart ? GAP_MS : deleting ? DELETE_MS : TYPE_MS;

    const timer = setTimeout(() => {
      if (atEnd) {
        setDeleting(true);
      } else if (atStart) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setCount((c) => c + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [count, deleting, index, roles, reduced]);

  // With reduced motion, swap whole words on a plain interval.
  useEffect(() => {
    if (!reduced) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % roles.length),
      REDUCED_CYCLE_MS
    );
    return () => clearInterval(timer);
  }, [reduced, roles.length]);

  const visible = reduced ? roles[index] : roles[index].slice(0, count);

  return (
    <p className={className}>
      <span className="sr-only">{roles.join(", ")}</span>
      <span
        className="relative inline-block text-left align-top"
        aria-hidden="true"
      >
        <span className="invisible">{longest}</span>
        <span className="absolute left-0 top-0 whitespace-pre">
          {/* A flat ink shape is printed behind the live role. */}
          <span className="ink-behind">{visible}</span>
          <span className="ink-caret" />
        </span>
      </span>
    </p>
  );
}
