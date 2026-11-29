import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System Status",
  description:
    "Real-time operational status of the Quantum LeapCore™ Engine and all IsLeapYear API endpoints.",
  alternates: {
    canonical: "/status",
  },
};

const StatusPage = () => {
  return <div>Status Page</div>;
};

export default StatusPage;
