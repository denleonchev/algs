export const binarySearch = <T>(arr: T[], target: T): number => {
  for (
    let leftIndex = 0, rightIndex = arr.length - 1;
    leftIndex <= rightIndex;
  ) {
    const middleIndex = Math.floor(0.5 * (rightIndex + leftIndex));
    const middleItem = arr[middleIndex];
    if (middleItem === target) {
      return middleIndex;
    } else if (leftIndex === rightIndex) {
      return -1;
    }

    if (middleItem < target) {
      leftIndex = middleIndex + 1;
    } else {
      rightIndex = middleIndex - 1;
    }
  }

  return -1;
};
