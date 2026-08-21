export function createIntersectionCallback(
  inViewAction: (entry: IntersectionObserverEntry) => void,
): (entries: IntersectionObserverEntry[]) => void {
  return (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry) => {
        inViewAction(entry);
      });
  };
}
