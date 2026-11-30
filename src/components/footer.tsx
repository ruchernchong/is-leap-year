import { cacheLife } from "next/cache";
import Link from "next/link";

export const Footer = async () => {
  "use cache";
  cacheLife("max");

  return (
    <footer className="border-line border-t">
      <div className="text-muted mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 py-7 text-sm sm:px-8">
        <span>
          © {new Date().getFullYear()} IsLeapYear. Gregorian rules since 1582.
        </span>
        <span className="*:hover:text-ink flex flex-wrap gap-5 *:motion-safe:transition-colors">
          <Link href="/leap-year">Leap year rules</Link>
          <Link href="/leap-years">List of leap years</Link>
          <Link href="/leap-year-code">Leap year code</Link>
          <Link href="/docs">Docs</Link>
          <Link href="/status">Status</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/llms.txt">llms.txt</Link>
          <a href="https://github.com/ruchernchong/is-leap-year">GitHub</a>
        </span>
      </div>
    </footer>
  );
};
