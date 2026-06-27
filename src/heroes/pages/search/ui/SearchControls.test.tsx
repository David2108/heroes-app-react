import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SearchControls } from "./SearchControls";
import { MemoryRouter } from "react-router";

if(typeof window.ResizeObserver === 'undefined') {
  class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = ResizeObserver;
}

const renderSearchControls = (initialEntries: string[] = ["/"]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <SearchControls />
    </MemoryRouter>,
  );
};

describe("SearchControls", () => {
  it("should render SearchControls with default values", () => {
    const { container } = renderSearchControls();
    expect(container).toMatchSnapshot();
  });
});
