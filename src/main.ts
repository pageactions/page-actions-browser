import { PageActions, type ActionOptions } from "@pageactions/page-actions-js";
import type { PageActionFunction } from "./types/functions.type";
import type { PageActionsConfig } from "./types/config.type";

const version = '0.10.0'
let verbose = true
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

if (verbose) {
  console.log(`Page Actions ${version} library initialized`);
}


function initializePageActions(config: PageActionsConfig | undefined): PageActions {
  verbose = config?.verbose || false
  if (!window.pageActionsConfig || !window.pageActionsConfig.siteId) {
    throw new Error("Page Actions not initialized properly using window.pageActionsConfig!");
  }
  const instance = new PageActions(config?.siteId ?? "");
  instance.accountId(config?.accountId ?? "");
  instance.collector(config?.collector ?? "");
  if (config?.group) {
    instance.group(config?.group)
  }
  instance.verbose(verbose);
  return instance;
}
