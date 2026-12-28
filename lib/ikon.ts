/**
 * Ikon Material Symbols yang dipakai situs ini, dan hanya itu yang diunduh: tanpa `icon_names`
 * Google mengirim seluruh set (317 KB). Ikon yang lupa dicantumkan tidak memicu error, ia tampil
 * sebagai kata mentah ("arrow_forward"); lib/ikon.test.ts yang menjaganya. Pola dari sdbi.
 */
export const IKON = [
  "arrow_forward",
  "call",
  "chat",
  "chevron_left",
  "chevron_right",
  "close",
  "directions",
  "engineering",
  "error",
  "expand_more",
  "handshake",
  "health_and_safety",
  "language",
  "location_on",
  "mail",
  "memory",
  "menu",
  "open_in_new",
  "precision_manufacturing",
  "route",
  "schedule",
  "search",
  "send",
  "square_foot",
  "straighten",
] as const;

/** Google menolak (HTTP 400) `icon_names` yang tidak urut abjad. */
export const URL_FONT_IKON =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" +
  `&icon_names=${IKON.toSorted().join(",")}&display=block`;
