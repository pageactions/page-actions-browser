import type { ActionOptions } from "@pageactions/page-actions-js";

export type PageActionFunction = (type: string, options: ActionOptions) => void;

export type PageActionOnViewFunction = (
  type: string,
  elementId: string,
  options: ActionOptions,
) => void;
