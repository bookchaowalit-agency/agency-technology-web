// Brand mark: a drawing title block in miniature — a framed block with a datum target and a revision delta.
// Decorative only; replaces the number box the agency sites used to share.
export function SiteMark({ className = '' }: Readonly<{ className?: string }>) {
  return (
    <span className={`site-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <rect className="mk-frame" x="3" y="9" width="42" height="30" />
        <line className="mk-rule" x1="25" y1="9" x2="25" y2="39" />
        <line className="mk-rule" x1="25" y1="24" x2="45" y2="24" />
        <line className="mk-thin" x1="29" y1="31" x2="41" y2="31" />
        <circle className="mk-datum" cx="14" cy="24" r="7" />
        <path className="mk-datum-fill" d="M14 17 A7 7 0 0 1 21 24 L14 24 Z M14 31 A7 7 0 0 1 7 24 L14 24 Z" />
        <path className="mk-delta" d="M35 11 L42 22 L28 22 Z" />
      </svg>
    </span>
  );
}
