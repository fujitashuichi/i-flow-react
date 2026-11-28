import { useContextManager } from "../../data/useContextManager";
import type { StepPayload } from "../types/common.types";
import type { DefineStep, DefineStepProps, StepComponent } from "../types/defineStep.types";
import { createCompleteStep } from "./completeStep";

/**
 * 
 * @example
 * const InputNameStep = defineStep<{}, { name: string }>({
 *  name: "inputName",
 *  View: ({ complete }) => {
 *    return (
 *      <button
 *        onSubmit={(e) => complete({ name: e.currentTarget.value })}
 *      >
 *        submit
 *      </button>
 *    )
 *  }
 * })
 */

export const defineStep: DefineStep = function<
  TContext extends StepPayload,
  TOutput extends StepPayload
>(
  { name, View }: DefineStepProps<TContext, TOutput>
) {
  const component: StepComponent = () => {
    const { getCurrentContext, addHistory } = useContextManager();
    
    const context = getCurrentContext();
    const complete = createCompleteStep(name, addHistory);

    return (
      <View context={context as unknown as TContext} complete={complete} />
    )
  };

  return component;
};
