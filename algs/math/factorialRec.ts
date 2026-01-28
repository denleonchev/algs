export const factorialRec = (n: number): number => {
  if (n === 0) {
    return 1;
  }

  return n * factorialRec(n - 1);
}
