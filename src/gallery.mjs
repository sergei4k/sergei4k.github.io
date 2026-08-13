export function getNextIndex(currentIndex, direction, total) {
  return (currentIndex + direction + total) % total;
}
