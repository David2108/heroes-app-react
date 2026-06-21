import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Brain, Eye, Gauge, Heart, Shield, Zap } from 'lucide-react';
import React from 'react'
import { HeroGridCard } from './HeroGridCard';

export const HeroGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Hero Card 1 - Superman */}
          <HeroGridCard 
          name="Superman" 
          realName="Clark Kent"
          description="The Last Son of Krypton, protector of Earth and symbol of hope for all humanity." 
          team="Justice League"
          image="/placeholder.svg?height=300&width=300" 
          status="Active" 
          universe="DC" 
          powers={["Flight", "Strength", "Speed"]} 
          stats={[
            {
                stat: 'Strength',
                level: 100,
                icon: <Zap className="h-3 w-3 text-orange-500" />,
                color: 'bg-orange-500'
            },
            {
                stat: 'Intelligence',
                level: 80,
                icon: <Brain className="h-3 w-3 text-blue-500" />,
                color: 'bg-blue-500'
            },
            {
                stat: 'Speed',
                level: 90,
                icon: <Gauge className="h-3 w-3 text-green-500" />,
                color: 'bg-green-500'
            },
            {
                stat: 'Durability',
                level: 100,
                icon: <Shield className="h-3 w-3 text-purple-500" />,
                color: 'bg-purple-500'
            },
          ]}
          firstAppeared="1938" />

        </div>
  )
}
