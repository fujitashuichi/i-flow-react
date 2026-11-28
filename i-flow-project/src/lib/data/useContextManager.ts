import type { ContextItem, ContextRecord } from "./types/context.types";
import { useState } from "react";
import type { StepPayload } from "../react/types/common.types";

export type ContextManagerHook = {
  getCurrentContext: () => StepPayload,
  addHistory: (newData: ContextItem) => void
}

export const useContextManager = (): ContextManagerHook => {
  const [record, setRecord] = useState<ContextRecord>([]);

  const getCurrentContext = (): StepPayload => {
    const current = record.at(-1)?.context;

    if (!current) {
      throw new Error("No contexts exists. \n The context must be initialized before starting Flow.");
    }
    return current;
  }

  const addHistory = (newData: ContextItem) => {
    setRecord((prev) => ([...prev, newData]));
  }


  return {
    getCurrentContext,
    addHistory
  }
}
