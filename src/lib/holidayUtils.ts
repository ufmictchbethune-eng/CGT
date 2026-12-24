
import { AppConfig } from '../../types';

export const getFrenchHolidays = (year: number, config?: AppConfig) => {
  const holidays: Record<string, string> = {
    [`${year}-01-01`]: "An",
    [`${year}-05-01`]: "Travail",
    [`${year}-05-08`]: "Victoire",
    [`${year}-07-14`]: "Fête Nat.",
    [`${year}-08-15`]: "Assomption",
    [`${year}-11-01`]: "Toussaint",
    [`${year}-11-11`]: "Armistice",
    [`${year}-12-25`]: "Noël",
  };

  // Alsace-Lorraine
  if (config?.showAlsaceLorraineHolidays) {
    holidays[`${year}-12-26`] = "St Étienne";
  }

  // Religious holidays (Recognized in France circular)
  // These are often calculated or fixed. For simplicity and without a library, 
  // we'll add the most common ones or those requested.
  if (config?.showReligiousHolidays ?? true) {
    // Catholic non-public
    holidays[`${year}-01-06`] = "Épiphanie";
    holidays[`${year}-02-02`] = "Chandeleur";
    // Others would need complex calculation (Aïd, Yom Kippour, etc.)
    // We'll stick to these for now or add more if we have specific dates.
  }

  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114, month = Math.floor(n / 31), day = (n % 31) + 1;
  const easter = new Date(year, month - 1, day);

  const addHoliday = (date: Date, name: string) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    holidays[`${y}-${m}-${d}`] = name;
  };

  const em = new Date(easter); em.setDate(easter.getDate() + 1); addHoliday(em, "L. Pâques");
  const as = new Date(easter); as.setDate(easter.getDate() + 39); addHoliday(as, "Ascension");
  const pe = new Date(easter); pe.setDate(easter.getDate() + 50); addHoliday(pe, "L. Pentecôte");

  if (config?.showAlsaceLorraineHolidays) {
    const vs = new Date(easter); vs.setDate(easter.getDate() - 2); addHoliday(vs, "Vendredi Saint");
  }

  return holidays;
};

export const isSchoolHoliday = (date: Date, config?: AppConfig) => {
  const zone = config?.schoolZone || 'B';
  if (zone === 'none') return false;

  const normalize = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const t = normalize(date);
  const year = date.getFullYear();

  let periods: { s: Date, e: Date }[] = [];

  if (year === 2026) {
    // Common
    const common = [
      { s: new Date(2026, 6, 4), e: new Date(2026, 7, 31) },  // Été
      { s: new Date(2026, 9, 17), e: new Date(2026, 10, 1) }, // Toussaint
      { s: new Date(2026, 11, 19), e: new Date(2027, 0, 3) }, // Noël
    ];

    if (zone === 'A') {
      periods = [
        { s: new Date(2026, 1, 7), e: new Date(2026, 1, 23) },  // Hiver
        { s: new Date(2026, 3, 4), e: new Date(2026, 3, 20) },  // Printemps
        ...common
      ];
    } else if (zone === 'B') {
      periods = [
        { s: new Date(2026, 1, 14), e: new Date(2026, 2, 2) },  // Hiver
        { s: new Date(2026, 3, 11), e: new Date(2026, 3, 27) }, // Printemps
        ...common
      ];
    } else { // Zone C
      periods = [
        { s: new Date(2026, 1, 21), e: new Date(2026, 2, 9) },  // Hiver
        { s: new Date(2026, 3, 18), e: new Date(2026, 4, 4) },  // Printemps
        ...common
      ];
    }
  } else if (year === 2025) {
    const common = [
      { s: new Date(2025, 6, 5), e: new Date(2025, 7, 31) },  // Été
      { s: new Date(2025, 9, 18), e: new Date(2025, 10, 2) }, // Toussaint
      { s: new Date(2025, 11, 20), e: new Date(2026, 0, 4) }, // Noël
    ];

    if (zone === 'A') {
      periods = [
        { s: new Date(2025, 1, 22), e: new Date(2025, 2, 10) }, // Hiver
        { s: new Date(2025, 3, 19), e: new Date(2025, 4, 5) },  // Printemps
        ...common
      ];
    } else if (zone === 'B') {
      periods = [
        { s: new Date(2025, 1, 8), e: new Date(2025, 1, 24) },  // Hiver
        { s: new Date(2025, 3, 5), e: new Date(2025, 3, 22) },  // Printemps
        ...common
      ];
    } else { // Zone C
      periods = [
        { s: new Date(2025, 1, 15), e: new Date(2025, 2, 3) },  // Hiver
        { s: new Date(2025, 3, 12), e: new Date(2025, 3, 28) }, // Printemps
        ...common
      ];
    }
  } else if (year === 2027) {
    const common = [
      { s: new Date(2027, 0, 1), e: new Date(2027, 0, 3) },  // Noël 2026
      { s: new Date(2027, 6, 3), e: new Date(2027, 8, 1) },  // Été
      { s: new Date(2027, 9, 23), e: new Date(2027, 10, 7) }, // Toussaint
      { s: new Date(2027, 11, 18), e: new Date(2027, 11, 31) }, // Noël
    ];

    if (zone === 'A') {
      periods = [
        { s: new Date(2027, 1, 13), e: new Date(2027, 1, 28) }, // Hiver
        { s: new Date(2027, 3, 10), e: new Date(2027, 3, 25) }, // Printemps
        ...common
      ];
    } else if (zone === 'B') {
      periods = [
        { s: new Date(2027, 1, 20), e: new Date(2027, 2, 7) },  // Hiver
        { s: new Date(2027, 3, 17), e: new Date(2027, 4, 2) },  // Printemps
        ...common
      ];
    } else { // Zone C
      periods = [
        { s: new Date(2027, 1, 6), e: new Date(2027, 1, 21) },  // Hiver
        { s: new Date(2027, 3, 3), e: new Date(2027, 3, 18) },  // Printemps
        ...common
      ];
    }
  }

  return periods.some(p => t >= normalize(p.s) && t <= normalize(p.e));
};

export const getWeekNumber = (d: Date) => {
  const date = new Date(d.getTime());
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 3 - (date.getDay() + 6) % 7);
  const week1 = new Date(date.getFullYear(), 0, 4);
  return 1 + Math.round(((date.getTime() - week1.getTime()) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
};
