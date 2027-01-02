import * as React from "react";

import { ComponentProps } from "../types";
import { createModule } from "../config";
import { MODULE_ROOT } from "../consts";

export function Root({ children }: ComponentProps) {
  return <>{children}</>;
}

export const RootModule = createModule(MODULE_ROOT, Root);
