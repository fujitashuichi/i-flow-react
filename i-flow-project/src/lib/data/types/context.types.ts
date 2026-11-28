import type { StepPayload } from "../../react/types/common.types";

export type ContextItem = {
  name: string;
  context: StepPayload;
};

export type ContextRecord = Array<ContextItem>;
