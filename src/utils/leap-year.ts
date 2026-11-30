/**
 * Utils for leap year calculations across different calendars
 */

// Checks if a year is a leap year in the Gregorian calendar
export function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// Checks if a year is a leap year in the Julian calendar
export function isJulianLeapYear(year: number): boolean {
  return year % 4 === 0;
}

// Checks if a Hebrew year (e.g. 5784) has a leap month (Adar I)
export function isHebrewLeapYear(year: number): boolean {
  return Temporal.PlainDate.from({ calendar: "hebrew", year, month: 1, day: 1 })
    .inLeapYear;
}

// Checks if a Chinese year has a leap month. The year is the Gregorian year
// in which the Chinese year begins (e.g. 2025 for the Year of the Snake)
export function isChineseLeapYear(year: number): boolean {
  return Temporal.PlainDate.from({
    calendar: "chinese",
    year,
    month: 1,
    day: 1,
  }).inLeapYear;
}

// Finds the next leap year after the given year (Gregorian calendar)
export function findNextGregorianLeapYear(year: number): number {
  let nextLeapYear = year + (4 - (year % 4));

  // Skip century years not divisible by 400 (e.g. 2096 -> 2104, not 2100)
  if (!isGregorianLeapYear(nextLeapYear)) {
    nextLeapYear += 4;
  }

  return nextLeapYear;
}

// Finds the last leap year before the given year (Gregorian calendar)
export function findPreviousGregorianLeapYear(year: number): number {
  let previousLeapYear = year - (year % 4 === 0 ? 4 : year % 4);

  // Skip century years not divisible by 400 (e.g. 2104 -> 2096, not 2100)
  if (!isGregorianLeapYear(previousLeapYear)) {
    previousLeapYear -= 4;
  }

  return previousLeapYear;
}

// Gets the number of days in February for a given year and calendar type
export function getDaysInFebruary(calendarType: string, year: number): number {
  switch (calendarType.toLowerCase()) {
    case "gregorian":
      return isGregorianLeapYear(year) ? 29 : 28;
    case "julian":
      return isJulianLeapYear(year) ? 29 : 28;
    case "hebrew":
    case "chinese":
      // These calendars don't have February, but we'll return a value for API consistency
      return 0;
    default:
      return 0;
  }
}

// Get interesting facts about a leap year
export function getLeapYearFacts(year: number): string[] {
  const facts: string[] = [];

  if (isGregorianLeapYear(year)) {
    facts.push(`${year} falls on a leap year in the Gregorian calendar.`);

    // Special leap years
    if (year % 400 === 0) {
      facts.push(
        `${year} is a special leap year that occurs only once every 400 years.`,
      );
    }

    // First leap year in Gregorian calendar
    if (year === 1584) {
      facts.push(
        "This was the first leap year in the Gregorian calendar after its introduction in 1582.",
      );
    }

    // Leap years with notable events (just a few examples)
    const historicalEvents: Record<number, string> = {
      1752: "This was the first leap year in England after it adopted the Gregorian calendar.",
      1896: "The first modern Olympic Games were held in Athens, Greece.",
      1904: "The Olympic Games were held in St. Louis, USA.",
      1912: "The Titanic sank in the North Atlantic Ocean.",
      1928: "Women competed in track and field at the Olympics for the first time.",
      1932: "Franklin D. Roosevelt was elected US President.",
      1940: "The first modern McDonald's restaurant was opened.",
      1944: "D-Day: Allied forces landed on the beaches of Normandy.",
      1948: "The State of Israel was established.",
      1952: "Queen Elizabeth II ascended to the throne.",
      1956: "The first transatlantic telephone cable was inaugurated.",
      1960: "John F. Kennedy was elected US President.",
      1968: "Martin Luther King Jr. and Robert F. Kennedy were assassinated.",
      1972: "The Watergate scandal began.",
      1976: "Apple Computer Company was founded.",
      1980: "The Rubik's Cube was released internationally.",
      1984: "Apple introduced the Macintosh computer.",
      1988: "The first Internet computer virus spread worldwide.",
      1992: "The World Wide Web was made available to the public.",
      1996: "The first cloned mammal, Dolly the sheep, was created.",
      2000: "Y2K concerns about computer systems' date handling.",
      2004: "Facebook was launched.",
      2008: "Barack Obama was elected US President.",
      2012: "The Higgs boson was discovered.",
      2016: "The UK voted to leave the European Union (Brexit).",
      2020: "The COVID-19 pandemic began.",
      2024: "Next scheduled Summer Olympic Games.",
    };

    if (year in historicalEvents) {
      facts.push(historicalEvents[year]);
    }

    // Future leap years
    if (year > 2025) {
      const today = new Date();
      const currentYear = today.getFullYear();
      const yearDiff = year - currentYear;
      facts.push(`${year} is ${yearDiff} years in the future from now.`);
    }
  } else {
    facts.push(`${year} is not a leap year in the Gregorian calendar.`);

    if (year % 4 === 0 && year % 100 === 0 && year % 400 !== 0) {
      facts.push(
        `Even though ${year} is divisible by 4, it's not a leap year because it's divisible by 100 but not by 400.`,
      );
    }

    const nextLeapYear = findNextGregorianLeapYear(year);
    facts.push(
      `The next leap year after ${year} is ${nextLeapYear}, which is ${nextLeapYear - year} years later.`,
    );
  }

  return facts;
}
