interface RequestCounterProps {
  totalRequests: number;
}

/** Total API requests served, as of page load. */
export const RequestsCounter = ({ totalRequests }: RequestCounterProps) => (
  <span className="text-ink inline-flex items-center gap-2 font-semibold tabular-nums">
    <span
      aria-hidden="true"
      className="bg-ink size-2 animate-pulse rounded-full motion-reduce:animate-none"
    />
    {totalRequests.toLocaleString("en-US")}
  </span>
);
