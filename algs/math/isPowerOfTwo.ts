export const isPowerOfTwo = (n: number): boolean => {
  if (n === 0) {
    return false;
  }

  for (let dividable = n; dividable > 1;) {
    if (dividable % 2 !== 0) {
      return false;
    }

    dividable = dividable / 2;
  }

  return true;
}
