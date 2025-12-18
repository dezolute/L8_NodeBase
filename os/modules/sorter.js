export function sortStringsIgnoreSpaces(arr) {
  if (!Array.isArray(arr)) return [];

  return [...arr].sort((a, b) => {
    const cleanA = String(a).replace(/\s+/g, '').toLowerCase();
    const cleanB = String(b).replace(/\s+/g, '').toLowerCase();

    if (cleanA < cleanB) return -1;
    if (cleanA > cleanB) return 1;
    return 0;
  });
}
