import { PageActions, type ActionOptions } from "@pageactions/page-actions-js";
import type { PageActionFunction } from "./types/functions.type";
import type { PageActionsConfig } from "./types/config.type";

export let pageActions: PageActions = initializePageActions(window.pageActionsConfig);

pageActions.pageView();

export function pageAction(type: string, options: ActionOptions = {}) {
  console.log("Replaced pageAction function: reported interaction " + type);
  pageActions.action(type, options);
}

declare global {
  interface Window {
    pageAction: PageActionFunction;
    pageActionsConfig: PageActionsConfig;
  }
}

window.pageAction = pageAction;

console.log("Page Actions library loaded");

function initializePageActions(config: PageActionsConfig | undefined): PageActions {
  if (!window.pageActionsConfig || !window.pageActionsConfig.siteId) {
    throw new Error("Page Actions not initialized properly using window.pageActionsConfig!");
  }
  const instance = new PageActions(config?.siteId ?? "");
  instance.accountId(config?.accountId ?? "");
  instance.collector(config?.collector ?? "");
  instance.verbose(true);
  return instance;
}
