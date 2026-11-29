interface LogoProps {
  size?: number;
  className?: string;
}

/** The "Page turn" mark: a calendar page with its corner folded over. Drawn on a 16px grid. */
export const Logo = ({ size = 28, className }: LogoProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    aria-hidden="true"
    className={className}
  >
    <path
      className="fill-ink"
      d="M4 1h8a3 3 0 0 1 3 3v5.5L9.5 15H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z"
    />
    <path className="fill-accent" d="M15 9.5 9.5 15v-3.5a2 2 0 0 1 2-2z" />
  </svg>
);
