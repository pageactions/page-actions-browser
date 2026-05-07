import { PageActions, type ActionOptions } from "@pageactions/page-actions-js";
import type { PageActionFunction } from "./types/functions.type";
import type { PageActionsConfig } from "./types/config.type";
import type { PageActionsQueue } from "./types/queue.type";

const version = "0.12.0";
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
  }
}

window.pageAction = pageAction;

// install visibility change flush action
addEventListener("visibilitychange", () => {
  if (document.visibilityState != "visible") {
    pageActions.flush();
  }
});

if (verbose) {
  console.log(`Page Actions ${version} library initialized`);
}
pageActions.pageView();
reportQueuedActions();

function initializePageActions(config: PageActionsConfig | undefined): PageActions {
  verbose = config?.verbose || false;
  if (!window.pageActionsConfig || !window.pageActionsConfig.siteId) {
    throw new Error("Page Actions not initialized properly using window.pageActionsConfig!");
  }
  const instance = new PageActions(config?.siteId ?? "");
  instance.accountId(config?.accountId ?? "");
  instance.collector(config?.collector ?? "");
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
