import { getHeroesByPageAction } from "@/actions/get-heroes-by-page.action";
import { useQuery } from "@tanstack/react-query";

export const usePaginatedHero = (page: number, limit: number, category: string) => {
    return useQuery({
        queryKey: ['heroes', {page, limit, category}], // Es el nombre del espacio en memoria donde se va ha guardar el resultado de la petición
        queryFn: () => getHeroesByPageAction(page, limit, category), // Es la función que se va ha ejecutar
        staleTime: 1000 * 60 * 5 // Va ha ser valido por 5 min
      });
}