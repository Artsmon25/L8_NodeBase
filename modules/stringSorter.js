export function sortStrings(arr) {
  if (!Array.isArray(arr)) return [];
  
  return [...arr].sort((a, b) => {
    const cleanA = a.replace(/\s+/g, '');
    const cleanB = b.replace(/\s+/g, '');
    return cleanA.localeCompare(cleanB);
  });
}