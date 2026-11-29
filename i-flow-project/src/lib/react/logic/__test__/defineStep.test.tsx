import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { defineStep } from "../defineStep";
import { render } from "@testing-library/react";
import type { StepView } from "../../types/StepView.types";
import { useContextManager } from "../../../data/useContextManager";

vi.mock("../../../data/useContextManager", () => ({
  useContextManager: vi.fn()
}));

describe("defineStepとContextの整合性", () => {
  const mockGetCurrentContext = vi.fn();
  const mockAddHistory = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(useContextManager).mockReturnValue({
      getCurrentContext: mockGetCurrentContext,
      addHistory: mockAddHistory
    });
  });


  it("defineStepはViewにContextを渡す", () => {
    const expected = { id: "mock" };
    mockGetCurrentContext.mockReturnValue(expected);

    const ViewMock: Mock<StepView> = vi.fn(() => {
      return <></>;
    });

    const StepComponent = defineStep({
      name: "name",
      View: ViewMock
    });

    render(<StepComponent />);

    expect(ViewMock).toHaveBeenCalledTimes(1);
    expect(
      ViewMock.mock.calls[0][0]
    ).toEqual(
      expect.objectContaining({
        context: expected,
        complete: expect.any(Function)
      })
    );
  });

  it("defineStepが正常にレンダリングできる", () => {
    mockGetCurrentContext.mockReturnValue({ message: "mock" });

    const StepComponent = defineStep<{ message: string }, {}>({
      name: "stepComponent",
      View: ({ context }) => {
        return <>{context.message}</>;
      }
    });

    expect(
      () => render(<StepComponent />)
    ).not.Throw();
  });
});
