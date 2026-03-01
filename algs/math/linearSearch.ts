export const linearSearch = <T>(arr: T[], target: T): number => {
  for (let index = 0; index < arr.length; index++) {
    const element = arr[index];
    if (element === target) {
      return index;
    }
  }

  return -1;
};
