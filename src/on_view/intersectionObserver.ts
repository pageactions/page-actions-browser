import type { PageActions } from "@pageactions/page-actions-js";
import type { PageActionsOnViewOptions } from "../types/viewOptions.type";
import { createIntersectionCallback } from "./intersectionCallback";

export const onViewEventAttribute = "data-onview-event"

export function createIntersectionObserver(
  pageActions: PageActions,
  onViewOptions: PageActionsOnViewOptions = {},
): IntersectionObserver | undefined {
  try {
    const observerOptions = {
      root: null,
      threshold: onViewOptions.threshold ?? 0.1,
    } as IntersectionObserverInit;
    const observer = new IntersectionObserver(
      createIntersectionCallback((entry) => {
        const element = entry.target;
        const eventName = element.getAttribute(onViewEventAttribute);
        if (eventName) {
          pageActions.action(eventName, { timestamp: entry.time, firstOnly: true })
        }
      }),
      observerOptions,
    );
    return observer;
  } catch (error) {
    console.error("Unable to register IntersectionObserver", error);
    pageActions.action("on_view_not_supported", { firstOnly: true });
  }
}
