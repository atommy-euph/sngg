import { act, render } from "@testing-library/react";
import { CountDown } from "./CountDown";

jest.mock("native-base", () => ({ Text: "span" }));

test("uses the clock on open and resume, then stops at midnight", () => {
  jest.useFakeTimers();
  try {
    const midnight = new Date(2038, 0, 20).getTime();
    jest.setSystemTime(midnight - 60500);
    const view = render(<CountDown deadline={midnight} />);
    expect(view.container.textContent).toBe("00:01:01");
    act(() => { jest.advanceTimersByTime(500); });
    expect(view.container.textContent).toBe("00:01:00");
    jest.setSystemTime(midnight - 300);
    act(() => { document.dispatchEvent(new Event("visibilitychange")); });
    expect(view.container.textContent).toBe("00:00:01");
    act(() => { jest.advanceTimersByTime(300); });
    expect(view.container.textContent).toBe("00:00:00");
    act(() => { jest.advanceTimersByTime(5000); });
    expect(view.container.textContent).toBe("00:00:00");
    view.unmount();
    jest.setSystemTime(midnight + 1000);
    const reopened = render(<CountDown deadline={midnight} />);
    expect(reopened.container.textContent).toBe("00:00:00");
    reopened.unmount();
  } finally {
    jest.useRealTimers();
  }
});
