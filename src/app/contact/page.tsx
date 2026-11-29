import type { Metadata } from "next";
import type { ContactPage as ContactPageSchema, WithContext } from "schema-dts";
import { ContactForm } from "@/components/contact-form";
import { StructuredData } from "@/components/structured-data";
import { BRAND_NAME, DOMAIN_NAME } from "@/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the IsLeapYear team. Questions about our API? Need support? We're here to help with your leap year detection needs.",
  openGraph: {
    title: `Contact Us | ${BRAND_NAME}`,
    description:
      "Get in touch with the IsLeapYear team. Questions about our API? Need support? We're here to help.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${BRAND_NAME}`,
    description:
      "Get in touch with the IsLeapYear team. Questions about our API? Need support? We're here to help.",
  },
  alternates: {
    canonical: "/contact",
  },
};

const ContactPage = () => {
  const structuredData: WithContext<ContactPageSchema> = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Us",
    description:
      "Get in touch with the IsLeapYear team for support and inquiries.",
    url: `https://${DOMAIN_NAME}/contact`,
    isPartOf: {
      "@type": "WebSite",
      name: BRAND_NAME,
      url: `https://${DOMAIN_NAME}`,
    },
  };

  const details = [
    ["Response time", "Within one leap cycle. Usually much sooner."],
    ["Found a bug?", "Open an issue and include the year that misbehaved."],
  ];

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="mx-auto flex max-w-6xl flex-wrap items-start gap-16 px-4 pt-12 pb-20 sm:px-8">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
          <p className="text-accent-text text-sm font-semibold">Contact</p>
          <h1 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[64px]">
            Talk to a leap year specialist.
          </h1>
          <p className="text-muted max-w-[640px] text-xl leading-[1.55]">
            Questions about the API, enterprise plans for teams that check
            February more than once, or a year you think we got wrong.
          </p>
          <dl className="mt-4">
            {details.map(([term, detail]) => (
              <div
                key={term}
                className="border-line flex flex-col gap-1 border-t py-4 last:border-b"
              >
                <dt className="text-muted text-xs font-semibold tracking-wider uppercase">
                  {term}
                </dt>
                <dd className="text-[17px]">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <ContactForm />
        </div>
      </div>
    </>
  );
};

export default ContactPage;
