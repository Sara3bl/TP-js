export const isExpired = (isoDate, ref = new Date()) =>
  new Date(isoDate) < ref;
// compare une date avec la date de référence 