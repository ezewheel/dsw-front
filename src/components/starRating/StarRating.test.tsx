import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import StarRating from "./StarRating";

describe("StarRating", () => {
  afterEach(cleanup);

  test("pinta las estrellas según la puntuación", () => {
    const { container } = render(<StarRating value={3.5} readOnly />);

    const fills = container.querySelectorAll<HTMLElement>(".star-rating-fill");

    expect([...fills].map((fill) => fill.style.width)).toEqual([
      "100%",
      "100%",
      "100%",
      "50%",
      "0%",
    ]);
  });

  test("permite elegir de media a cinco estrellas", () => {
    const handleChange = vi.fn();
    render(<StarRating value={0} onChange={handleChange} />);

    screen.getAllByRole("button").forEach((star) => fireEvent.click(star));

    expect(handleChange.mock.calls.flat()).toEqual([
      0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5,
    ]);
  });

  test("no se puede cambiar si es de solo lectura", () => {
    render(<StarRating value={4} readOnly />);

    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
});
