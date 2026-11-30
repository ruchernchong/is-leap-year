import type { Graph, Thing, WithContext } from "schema-dts";

interface Props<T extends Thing> {
  data: WithContext<T> | Graph;
}

export const StructuredData = <T extends Thing>({ data }: Props<T>) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: Required for JSON-LD structured data, "<" is escaped to prevent XSS
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);
