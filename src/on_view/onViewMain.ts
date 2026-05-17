export function createIntersectionCallback(
  callback: () => void,
): (entries: IntersectionObserverEntry[]) => void {
  return (entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(() => callback());
  };
}
