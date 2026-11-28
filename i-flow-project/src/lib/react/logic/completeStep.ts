import type { ContextManagerHook } from "../../data/useContextManager";
import type { StepPayload } from "../types/common.types";
import type { Complete } from "../types/StepView.types";

export const createCompleteStep = <TOutput extends StepPayload>(
  name: string,
  addHistory: ContextManagerHook["addHistory"]
): Complete<TOutput> => {
  return (output: TOutput) => {
    addHistory({
      name,
      context: output
    });

    return output;
  }
}
