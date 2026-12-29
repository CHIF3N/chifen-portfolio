/**
 * Picks the seasonal look for a date, using the visitor's own clock.
 * Base.astro inlines this function into <head> so the colours are right on the
 * first paint, which means it has to stay self-contained (no imports, no
 * outside variables). Colours for each name live in src/styles/seasons.css.
 *
 * Preview any season with ?season=valentines, or ?season=none for the normal look.
 * @param {Date} date
 * @returns {string} season name, or '' for the everyday theme
 */
export function pickSeason(date) {
  const y = date.getFullYear();
  const md = (date.getMonth() + 1) * 100 + date.getDate();

  if (md >= 1231 || md <= 105) return 'newyear';
  if (md >= 201 && md <= 214) return 'valentines';
  if (md >= 506 && md <= 512) return 'nurses'; // International Nurses Day, 12 May
  if (md >= 515 && md <= 520) return 'cameroon'; // National Day, 20 May
  if (md >= 1024 && md <= 1031) return 'halloween';
  if (md >= 1201) return 'christmas';

  // Easter Sunday (Gregorian computus). The look runs Good Friday to Easter Monday.
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  const easter = new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  const days = Math.round((new Date(y, date.getMonth(), date.getDate()).getTime() - easter.getTime()) / 864e5);
  return days >= -2 && days <= 1 ? 'easter' : '';
}
