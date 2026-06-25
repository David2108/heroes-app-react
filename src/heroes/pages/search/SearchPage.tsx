import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from '@/heroes/pages/search/ui/SearchControls';
import { CustomBreadcome } from '../../components/CustomBreadcome';
import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction } from '@/actions/search-heroes.action';
import { HeroGrid } from '@/heroes/components/HeroGrid';

export const SearchPage = () => {

  const [searchParam, setSearchParams] = useSearchParams();
  const name = searchParam.get('name') ?? undefined;
  const strength = searchParam.get('strength') ?? undefined;

  const {data = []} = useQuery({
    queryKey: ['heroes', {name, strength}],
    queryFn: () => searchHeroesAction({name, strength}),
    staleTime: 1000 * 60 * 5
  });

  return (
    <>

      <CustomBreadcome 
      currentPage='Buscador de héroes'
      breadcrumbs={[
        {label: 'Componente', to: ''}
      ]}
      />

      <CustomJumbotron
        title='Búsqueda de SuperHéroes'
        description='Descubre, explora y administra super héroes y villanos'
      />

      {/* Stats Dashboard */}
      <HeroStats />

      {/* Filter and search */}
      <SearchControls />

      <HeroGrid data={data} />
    </>
  )
}

export default SearchPage;
