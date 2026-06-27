import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider, useParams, useSearchParams } from "react-router";
import { appRouter } from "./app.router";

vi.mock('@/heroes/layouts/HeroesLayout', () => ({
    HeroesLayout: () => <div data-testid="heroes-layout">
        <Outlet />
    </div>
}));

vi.mock('@/heroes/pages/home/HomePage', () => ({
    HomePage: () => <div data-testid="home-page">HomePage</div>
}));

vi.mock('@/heroes/pages/hero/HeroPage', () => ({
    HeroPage: () => {
        const {idSlug = ''} = useParams();
        return <div data-testid="hero-page">HeroPage - {idSlug}</div>
    }
}));

vi.mock('@/heroes/pages/search/SearchPage', () => ({
    default: () => <div data-testid="search-page">SearchPage</div>
}));

describe('appRouter', () => {
    it('should be configured as expected', () => {
        expect(appRouter.routes).toMatchSnapshot();
    });

    it('should render home page at root path', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/'],
        })
        render(<RouterProvider router={router} />);
        expect(screen.getByTestId('home-page')).toBeDefined();
    });

    it('should render hero page at /heroes/:idSlug path', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/heroes/superman'],
        })
        render(<RouterProvider router={router} />);
        expect(screen.getByTestId('hero-page').innerHTML).toContain('HeroPage - superman');
    });

    it('should render search page at /search path', async () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/search'],
        })
        render(<RouterProvider router={router} />);
        expect(await screen.findByTestId('search-page')).toBeDefined();
    });

    it('should redirect to home page for unknown routes', async () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/otra-pagina-rara'],
        })
        render(<RouterProvider router={router} />);
        expect(await screen.findByText('HomePage')).toBeDefined();
    });
});