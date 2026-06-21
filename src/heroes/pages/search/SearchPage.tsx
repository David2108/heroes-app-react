import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { SearchControls } from '@/heroes/pages/search/ui/SearchControls';
import { useLocation } from 'react-router';
import { CustomBreadcome } from '../../components/CustomBreadcome';

export const SearchPage = () => {

  const { pathname } = useLocation();
  const currentPage = pathname.split('/').slice(-1)[0];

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
    </>
  )
}

export default SearchPage;
