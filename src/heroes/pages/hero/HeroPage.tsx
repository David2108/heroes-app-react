import { CustomBreadcome } from '../../components/CustomBreadcome';
import { useLocation } from 'react-router';

export const HeroPage = () => {

    const {pathname} = useLocation();
    const currentPage = pathname.split('/').slice(-1)[0];

  return (
    <>
      <CustomBreadcome currentPage={currentPage}/>
      <div>HeroPage</div>
    </>
  )
}
