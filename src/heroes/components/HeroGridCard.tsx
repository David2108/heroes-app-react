import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Eye, Heart } from 'lucide-react';
import type { JSX } from 'react';

interface Stats {
    stat: string;
    level: number;
    icon: JSX.Element;
    color: string;
}

interface Props {
    name: string;
    realName: string;
    description: string;
    team: string;
    image: string;
    status: string;
    universe: string;
    powers: string[];
    stats: Stats[];
    firstAppeared: string;
}

export const HeroGridCard = ({ name, realName, description, team, image, status, universe, powers, stats, firstAppeared }: Props) => {
    return (
        <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={image}
                    alt="Superman"
                    className="object-cover transition-all duration-500 group-hover:scale-110"
                />

                {/* Status indicator */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                    {status}
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <Badge variant="secondary" className="text-xs bg-white/90 text-gray-700">
                        Active
                    </Badge>
                </div>

                {/* Universe badge */}
                <Badge className="absolute top-3 right-3 text-xs bg-blue-600 text-white">{universe}</Badge>

                {/* Favorite button */}
                <Button size="sm" variant="ghost" className="absolute bottom-3 right-3 bg-white/90 hover:bg-white">
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                </Button>

                {/* View details button */}
                <Button
                    size="sm"
                    variant="ghost"
                    className="absolute bottom-3 left-3 bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <Eye className="h-4 w-4 text-gray-600" />
                </Button>
            </div>

            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div className="space-y-1">
                        <h3 className="font-bold text-lg leading-tight">{name}</h3>
                        <p className="text-sm text-gray-600">{realName}</p>
                    </div>
                    <Badge className="text-xs bg-green-100 text-green-800 border-green-200">Hero</Badge>
                </div>
                <Badge variant="outline" className="w-fit text-xs">
                    {team}
                </Badge>
            </CardHeader>

            <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-2">
                    {description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    {
                        stats.map((stat, index) => (
                            <div key={index} className="space-y-1">
                                <div className="flex items-center gap-1">
                                    {stat.icon}
                                    <span className="text-xs font-medium">{stat.stat}</span>
                                </div>
                                <Progress value={stat.level} className="h-2" activeColor={stat.color}/>
                            </div>
                        ))
                    }
                </div>

                {/* Powers */}
                <div className="space-y-2">
                    <h4 className="font-medium text-sm">Powers:</h4>
                    <div className="flex flex-wrap gap-1">
                        {
                            powers.map((power, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                    {power}
                                </Badge>
                            ))
                        }

                        <Badge variant="outline" className="text-xs bg-gray-100">
                            +4 more
                        </Badge>
                    </div>
                </div>

                <div className="text-xs text-gray-500 pt-2 border-t">First appeared: {firstAppeared}</div>
            </CardContent>
        </Card>
    )
}
