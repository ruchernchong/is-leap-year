"use client";

import { RealtimeProvider, useRealtime } from "@upstash/realtime/client";
import { useState } from "react";
import type { RealtimeEvents } from "@/lib/realtime";

interface RequestCounterProps {
  totalRequests: number;
}

/** Live total of API requests, updated over Upstash Realtime. */
export const RequestsCounter = (props: RequestCounterProps) => (
  <RealtimeProvider>
    <LiveRequestsCounter {...props} />
  </RealtimeProvider>
);

const LiveRequestsCounter = ({ totalRequests }: RequestCounterProps) => {
  const [requests, setRequests] = useState(totalRequests);

  useRealtime<RealtimeEvents, "requests.count">({
    events: ["requests.count"],
    onData({ data }) {
      setRequests(data);
    },
  });

  return (
    <span className="text-ink inline-flex items-center gap-2 font-semibold tabular-nums">
      <span
        aria-hidden="true"
        className="bg-ink size-2 animate-pulse rounded-full motion-reduce:animate-none"
      />
      {/* Re-keyed per update so each new count ticks in; the server's first value doesn't animate */}
      <span
        key={requests}
        className={
          requests === totalRequests
            ? undefined
            : "motion-safe:animate-tick motion-reduce:animate-fade inline-block"
        }
      >
        {requests.toLocaleString("en-US")}
      </span>
    </span>
  );
};
