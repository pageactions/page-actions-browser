import type { ActionOptions } from "@pageactions/page-actions-js";
import type { PageActionsOnViewOptions } from "./viewOptions.type";

export type PageActionFunction = (type: string, options: ActionOptions) => void;

export type PageActionOnViewFunction = (
  type: string,
  elementId: string,
  options: ActionOptions,
  onViewOptions: PageActionsOnViewOptions | undefined,
) => void;
