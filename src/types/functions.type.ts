import type { ActionOptions } from "@pageactions/page-actions-js";

export type PageActionFunction = (type: string, options: ActionOptions) => void;
