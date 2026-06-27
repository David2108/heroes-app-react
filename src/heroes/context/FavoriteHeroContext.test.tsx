import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import {
  FavoriteHeroContext,
  FavoriteHeroProvider,
} from "./FavoriteHeroContext";
import { beforeEach, describe, expect, it } from "vitest";
import { use } from "react";
import type { Hero } from "@/interfaces/hero.interface";

const mockHero = {
    id: '1',
    name: 'Batman'
}

const TestComponent = () => {
  const { favorites, favoriteCount, isFavorite, toggleFavorite } =
    use(FavoriteHeroContext);

  return (
    <div>
      <div data-testid="favorite-count">{favoriteCount}</div>
      <div data-testid="favorites">
        {favorites.map((favorite) => (
          <div key={favorite.id} data-testid={`hero-${favorite.id}`}>
            {favorite.name}
          </div>
        ))}
      </div>

      <button
        data-testid="toggle-favorite"
        onClick={() => toggleFavorite(mockHero as Hero)}
      >
        Toggle Favorite
      </button>

      <div data-testid="is-favorite">{isFavorite(mockHero as Hero).toString()}</div>
    </div>
  );
};

const renderContextTest = () => {
  return render(
    <FavoriteHeroProvider>
      <TestComponent />
    </FavoriteHeroProvider>,
  );
};

describe("FavoriteHeroContext", () => {

beforeEach(() => {
  localStorage.clear();
});

  it("should initialize with default values", () => {
    renderContextTest();
    screen.debug();
    expect(screen.getByTestId("favorite-count").textContent).toBe("0");
    expect(screen.getByTestId("favorites").children).toHaveLength(0);
  });

  it("should add hero to favorites when toggleFavorite is called with new hero", () => {
    renderContextTest();
    const button = screen.getByTestId("toggle-favorite");

    fireEvent.click(button);
    
    expect(screen.getByTestId("is-favorite").textContent).toBe("true");
    expect(screen.getByTestId("hero-1").textContent).toBe("Batman");

    expect(localStorage.getItem("favorites")).toBe(JSON.stringify([mockHero]));
  });

  it("should remove hero from favorites when toggleFavorite is called", () => {
    localStorage.setItem("favorites", JSON.stringify([mockHero]));

    renderContextTest();
    expect(screen.getByTestId("favorite-count").textContent).toBe("1");
    expect(screen.getByTestId("is-favorite").textContent).toBe("true");
    expect(screen.getByTestId("hero-1").textContent).toBe("Batman");
    
    const button = screen.getByTestId("toggle-favorite");
    fireEvent.click(button);
    
    expect(screen.getByTestId("is-favorite").textContent).toBe("false");
    expect(screen.getByTestId("favorites").children).toHaveLength(0);

    expect(localStorage.getItem("favorites")).toBe(JSON.stringify([]));
  });
});
