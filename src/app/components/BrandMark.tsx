export function BrandMark({
  className = "",
  tonal = false,
}: {
  className?: string;
  tonal?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 0 48 46 96 0v100H72V54L48 78 24 54v46H0V0Z"
        fill="currentColor"
      />
      <path d="m108 25 24 23v52h-24V25Z" fill="currentColor" />
      <path
        d="M108 0h24v24L108 0Z"
        fill={tonal ? "currentColor" : "var(--accent)"}
      />
    </svg>
  );
}
