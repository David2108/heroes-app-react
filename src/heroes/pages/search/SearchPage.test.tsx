import { render, waitFor, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { SearchPage } from "./SearchPage";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoriteHeroProvider } from "@/heroes/context/FavoriteHeroContext";
import { searchHeroesAction } from "@/actions/search-heroes.action";
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary";
import type { Hero } from "@/interfaces/hero.interface";

vi.mock("@/actions/search-heroes.action", () => ({
  searchHeroesAction: vi.fn(),
}));
const mockSearchHeroesAction = vi.mocked(searchHeroesAction);

vi.mock("@/heroes/hooks/useHeroSummary");
const mockUseHeroSummary = vi.mocked(useHeroSummary);
mockUseHeroSummary.mockReturnValue({
  data: undefined,
  isLoading: false,
  isError: false,
  isSuccess: true,
  error: null,
} as unknown as ReturnType<typeof useHeroSummary>);

vi.mock("@/components/custom/CustomJumbotron", () => ({
  CustomJumbotron: () => <div data-testid="custom-jumbotron" />,
}));

vi.mock("@/heroes/components/HeroGrid", () => ({
  HeroGrid: ({ data }: { data: Hero[] }) => (
    <div data-testid="hero-grid">{data.length}</div>
  ),
}));

vi.mock("@/heroes/pages/search/ui/SearchControls", () => ({
  SearchControls: () => <div data-testid="search-controls" />,
}));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const renderSearchPage = (initialEntries: string[] = ["/search"]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <FavoriteHeroProvider>
        <QueryClientProvider client={queryClient}>
          <SearchPage />
        </QueryClientProvider>
      </FavoriteHeroProvider>
    </MemoryRouter>,
  );
};

describe("SearchPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    mockSearchHeroesAction.mockResolvedValue([]);
  });

  it("should render SearchPage with default values", async () => {
    const { container } = renderSearchPage();
    expect(container).toMatchSnapshot();
  });

  it("should call search action with name parameter", () => {
    const { container } = renderSearchPage(["/search?name=superman"]);
    expect(mockSearchHeroesAction).toHaveBeenCalledWith({
      name: "superman",
      strength: undefined,
    });
    expect(container).toMatchSnapshot();
  });

  it("should call search action with strength parameter", () => {
    const { container } = renderSearchPage(["/search?strength=6"]);
    expect(mockSearchHeroesAction).toHaveBeenCalledWith({
      name: undefined,
      strength: "6",
    });
    expect(container).toMatchSnapshot();
  });

  it("should call search action with strength and name parameter", () => {
    const { container } = renderSearchPage([
      "/search?strength=6&name=superman",
    ]);
    expect(mockSearchHeroesAction).toHaveBeenCalledWith({
      name: "superman",
      strength: "6",
    });
    expect(container).toMatchSnapshot();
  });

  it("should render HeroGrid with search results", async () => {
    const mockHeroes = [
      { id: "1", name: "Superman", strength: 10 } as unknown as Hero,
      { id: "2", name: "Batman", strength: 8 } as unknown as Hero,
    ];
    mockSearchHeroesAction.mockResolvedValue(mockHeroes);
    renderSearchPage();
    await waitFor(() => {
      expect(screen.getByTestId("hero-grid").textContent).toBe("2");
    });
  });
});
