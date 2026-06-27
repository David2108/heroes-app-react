import { describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useHeroSummary } from "./useHeroSummary";
import type { PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { getSummaryAction } from "@/actions/get-summary.action";
import type { SummaryInformationResponse } from "@/interfaces/summary-information.response";

vi.mock('@/actions/get-summary.action', () => ({
    getSummaryAction: vi.fn()
}));

const mockGetSummaryResponse = vi.mocked(getSummaryAction);

const tanstackCustomProvider = () => {
    return ({ children }: PropsWithChildren) => {
        const queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false
                }
            }
        });
        return (
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        )
    }
}

describe('useHeroSummary', () => {
    it('should return the initial state (isLoading)', () => {
        const { result } = renderHook(() => useHeroSummary(), {
            wrapper: tanstackCustomProvider()
        });

        expect(result.current.isLoading).toBe(true);
        expect(result.current.isError).toBe(false);
        expect(result.current.data).toBe(undefined);
        expect(result.current.data).toBeUndefined();

    });

    it('should return success state with data when API call successful', async () => {
        
        const mockSummaryData = {
            totalHeroes: 25,
            strongestHero: {
                id: '1',
                name: 'Clark Kent',
            },
            smartestHero: {
                id: '2',
                name: 'Bruce Wayne',
            },
            heroCount: 10,
            villainCount: 15
        } as SummaryInformationResponse;
        
        mockGetSummaryResponse.mockResolvedValue(mockSummaryData);
        
        const { result } = renderHook(() => useHeroSummary(), {
            wrapper: tanstackCustomProvider()
        });

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true);
        });

        expect(result.current.isLoading).toBe(false);
        expect(result.current.isError).toBe(false);
        expect(result.current.data).toBeDefined();
        expect(result.current.data).toStrictEqual(mockSummaryData);

    });

    it('should return error state when API call fails', async () => {
        const mockError = new Error('Failed to fetch summary');
        mockGetSummaryResponse.mockRejectedValue(mockError);

        const { result } = renderHook(() => useHeroSummary(), {
            wrapper: tanstackCustomProvider()
        });
        
        await waitFor(() => {
            expect(result.current.isError).toBe(true);
        });

        expect(result.current.isLoading).toBe(false);
        expect(result.current.isSuccess).toBe(false);
        expect(result.current.data).toBeUndefined();
        expect(result.current.error).toBe(mockError);
    });
}); 