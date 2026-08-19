import { PageActions, type ActionOptions } from "@pageactions/page-actions-js";
import type { PageActionFunction, PageActionOnViewFunction } from "./types/functions.type";
import type { PageActionsConfig } from "./types/config.type";
import type { PageActionsQueue } from "./types/queue.type";
import { createIntersectionCallback } from "./on_view/intersectionCallback";
import type { PageActionsOnViewOptions } from "./types/viewOptions.type";
import { createIntersectionObserver, onViewEventAttribute } from "./on_view/intersectionObserver";

const version = "1.1.0";
let verbose = true;

export let pageActions: PageActions = initializePageActions(window.pageActionsConfig);

export function pageAction(type: string, options: ActionOptions = {}) {
  pageActions.action(type, options);
}

declare global {
  interface Window {
    pageAction: PageActionFunction;
    pageActionsConfig?: PageActionsConfig;
    pageActionsQueue?: PageActionsQueue;
    pageActionOnView: PageActionOnViewFunction;
  }
}

window.pageAction = pageAction;

if (verbose) {
  console.log(`Page Actions ${version} library initialized`);
}
pageActions.pageView();
reportQueuedActions();
pageActions.registerVisibilityListener();

// onView begin
let onViewObserver: IntersectionObserver | undefined = undefined;

function enableOnViewListener(): void {
  onViewObserver = createIntersectionObserver(pageActions)
}

function pageActionOnView(
  type: string,
  elementId: string,
  options: ActionOptions = {},
  onViewOptions: PageActionsOnViewOptions = {},
): void {
  if (!onViewObserver) {
    console.log('Call PageActions.enableOnViewListener() before adding on view action')
    return;
  }
  const elementsList = document.querySelectorAll("#" + elementId);
  if (elementsList.length > 0) {
    if (elementsList.length > 1) {
      console.log(`pageActionOnView: Found multiple elements with id <${elementId}>`);
    }
    elementsList.forEach((element) => {
      element.setAttribute(onViewEventAttribute, type);
      onViewObserver?.observe(element);
    });
  } else {
    pageActions.action("err_" + type);
    console.log(`pageActionOnView: Provided element with id <${elementId}> not found in document`);
  }
}

// onView init
enableOnViewListener()
window.pageActionOnView = pageActionOnView;

// onView end

function initializePageActions(config: PageActionsConfig | undefined): PageActions {
  verbose = config?.verbose || false;
  if (!window.pageActionsConfig || !window.pageActionsConfig.siteId) {
    throw new Error("Page Actions not initialized properly using window.pageActionsConfig!");
  }
  const instance = new PageActions(config?.siteId ?? "");
  instance.accountId(config?.accountId ?? "");
  if (config?.collector) {
    instance.collector(config?.collector);
  }
  if (config?.group) {
    instance.group(config?.group);
  }
  instance.verbose(verbose);
  return instance;
}

function reportQueuedActions(): void {
  const queue = window.pageActionsQueue;
  if (!queue) return;
  if (verbose) {
    console.log("Page actions queued before script loaded: " + queue.length);
  }
  queue.forEach((actionEntry) => pageAction(actionEntry[0], actionEntry[1]));
}
