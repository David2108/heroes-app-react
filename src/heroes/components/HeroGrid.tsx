import { HeroGridCard } from './HeroGridCard';
import type { Hero } from '@/interfaces/hero.interface';

interface Props {
  data: Hero[]
}

export const HeroGrid = ({ data = [] }: Props) => {
  console.log(data);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
      {/* Hero Card 1 - Superman */}

      {
        data.map(hero => (
          <HeroGridCard
            key={hero.id}
            data={hero}
          />
        ))
      }

    </div>
  )
}
