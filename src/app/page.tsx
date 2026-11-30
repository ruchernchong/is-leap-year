import type { Metadata } from "next";
import { cacheLife, io } from "next/cache";
import { Suspense } from "react";
import type { SoftwareApplication, WithContext } from "schema-dts";
import { RequestsCounter } from "@/components/requests-counter";
import { StructuredData } from "@/components/structured-data";
import { YearExplorer } from "@/components/year-explorer";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";
import { getTotalRequests } from "@/utils/requests";
import packageJson from "../../package.json";

export const metadata: Metadata = {
  title: "Home",
  description:
    "High-performance leap year detection API for developers. Integrate our reliable leap year service into your applications for accurate date calculations.",
  openGraph: {
    title: `${BRAND_NAME} - The Ultimate Leap Year Detection API`,
    description:
      "High-performance leap year detection API for developers. Integrate our reliable leap year service into your applications for accurate date calculations.",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

const structuredData: WithContext<SoftwareApplication> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "IsLeapYear",
  applicationCategory: "DeveloperApplication",
  description:
    "High-performance leap year detection API for developers. Integrate our reliable leap year service into your applications for accurate date calculations.",
  url: `https://${DOMAIN_NAME}`,
  sameAs: [`https://${DOMAIN_NAME}/docs`, `https://${DOMAIN_NAME}/tools`],
  applicationSuite: "Date Calculation Tools",
  keywords: "leap year, date calculation, API, developer tools",
  softwareVersion: packageJson.version,
};

// Read from Redis on every visit. io() stops prerendering before the read, so
// getTotalRequests() never catches the fetch Next.js aborts when a prerender ends
const LiveRequestsCount = async () => {
  await io();
  return <RequestsCounter totalRequests={await getTotalRequests()} />;
};

const getCurrentYear = async () => {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
};

const HomePage = async () => {
  const currentYear = await getCurrentYear();

  return (
    <>
      <StructuredData data={structuredData} />
      <YearExplorer
        initialYear={currentYear}
        counter={
          // The count is read per request, so it streams in after the prerendered page
          <Suspense fallback={<span className="text-muted">…</span>}>
            <LiveRequestsCount />
          </Suspense>
        }
      />
    </>
  );
};

export default HomePage;
