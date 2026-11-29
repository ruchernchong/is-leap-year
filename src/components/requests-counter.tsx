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
        className="bg-accent size-2 animate-pulse rounded-full motion-reduce:animate-none"
      />
      {requests.toLocaleString("en-US")}
    </span>
  );
};
