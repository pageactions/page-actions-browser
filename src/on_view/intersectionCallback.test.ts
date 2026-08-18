import { describe, expect, test, vi } from "vitest";
import { createIntersectionCallback } from "./intersectionCallback";

describe("createIntersectionCallback", () => {
  test("should not call action on empty entries", () => {
    // given
    const action = vi.fn();

    // when
    createIntersectionCallback(action)([]);

    // then
    expect(action).toHaveBeenCalledTimes(0);
  });

  test("should call action when single intersecting entry", () => {
    // given
    const action = vi.fn();

    // when
    createIntersectionCallback(action)([
      {
        isIntersecting: true,
      } as IntersectionObserverEntry,
    ]);

    // then
    expect(action).toHaveBeenCalledTimes(1);
  });

  test("should not call action when element is leaving intersection", () => {
    // given
    const action = vi.fn();

    // when
    createIntersectionCallback(action)([
      {
        isIntersecting: false,
      } as IntersectionObserverEntry,
    ]);

    // then
    expect(action).toHaveBeenCalledTimes(0);
  });

  test("should call action for each intersecting entry", () => {
    // given
    const action = vi.fn();

    // when
    createIntersectionCallback(action)([
      {
        isIntersecting: true,
      } as IntersectionObserverEntry,
      {
        isIntersecting: true,
      } as IntersectionObserverEntry,
    ]);

    // then
    expect(action).toHaveBeenCalledTimes(2);
  });
});
