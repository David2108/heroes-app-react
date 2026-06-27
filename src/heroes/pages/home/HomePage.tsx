import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { CustomPagination } from '@/components/custom/CustomPagination';
import { CustomBreadcome } from '@/heroes/components/CustomBreadcome';
import { useSearchParams } from 'react-router';
import { use, useMemo } from "react";
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary";
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero";
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext";

export const HomePage = () => {

  /*
    useSearchParams
    - Se usa para manejar los query params
    - Siempre son string
    - Se puede obtener sus valores -> searchParam.get('page')
  */
  const [searchParams, setSearchParams] = useSearchParams("?tab=all");

  const activeTab = searchParams.get('tab') ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6';
  const category = searchParams.get('category') ?? 'all';

  const selectTab = useMemo(() => {
    const validTabs = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab]);

  const { favoriteCount, favorites } = use(FavoriteHeroContext);

  const handleTab = (valueTab: string, valueCategory: string) => {
    if (!valueTab || !valueCategory) return;
    setSearchParams((prev) => {
      prev.set('tab', valueTab);
      prev.set('category', valueCategory);
      prev.set('page', '1');
      return prev;
    })
  }

  //const [activeTab, setActiveTab] = useState<"all" | "favorites" | "heroes" | "villains">('all');

  /*
    - Se va ha ejecutar una primera vez y eln resultado va hacer valido por 5 min,
      si durante ese tiempo se vuelve a ejecutar el código no se va ha ejecutar la función sino que va ha devolver
      el resultado que se guardo en cache
  */
  const { data: heroesResponse } = usePaginatedHero(+page, +limit, category);
  const { data: summary } = useHeroSummary();

  // useEffect(() => {
  //   getHeroesByPage()
  //     .then(data => console.log(data));
  // }, []);

  return (
    <>
      <>

        {/* Header */}
        <CustomJumbotron
          title="Universo de Superhéroes"
          description="Descubre, explora y administra super héroes y villanos"
        />

        {/* Breadcrumb */}
        <CustomBreadcome currentPage="Superhéroes" />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs value={selectTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger
              value="all"
              onClick={() => handleTab('all', 'all')}
            >
              All Characters ({summary?.totalHeroes})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() => handleTab('favorites', 'favorite')}
            >
              Favorites ({favoriteCount})
            </TabsTrigger>
            <TabsTrigger
              value="heroes"
              onClick={() => handleTab('heroes', 'Hero')}
            >
              Heroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger
              value="villains"
              onClick={() => handleTab('villains', 'Villain')}
            >
              Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <h1>Todos los personajes</h1>
            <HeroGrid data={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="favorites">
            <h1>Todos los favoritos</h1>
            <HeroGrid data={favorites} />
          </TabsContent>
          <TabsContent value="heroes">
            <h1>Todos los heroes</h1>
            <HeroGrid data={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="villains">
            <h1>Todos los villanos</h1>
            <HeroGrid data={heroesResponse?.heroes ?? []} />
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        {
          selectTab === 'favorites' &&
          (<CustomPagination totalPages={heroesResponse?.pages ?? 1} />)
        }
      </>
    </>
  )
}
