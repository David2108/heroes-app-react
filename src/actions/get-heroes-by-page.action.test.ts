import { beforeEach, describe, expect, it } from "vitest";
import { getHeroesByPageAction } from "./get-heroes-by-page.action";
import { heroApi } from "@/api/hero.api";
import AxiosMockAdapter from "axios-mock-adapter";

const BASE_URL = import.meta.env.VITE_API_URL;

describe('getHeroesByPageAction', () => {

    const heroesApiMock = new AxiosMockAdapter(heroApi);

    beforeEach(() => {
        heroesApiMock.reset();
    });

    it('should return default heroes', async () => {

        heroesApiMock.onGet('/').reply(200, {
            total: 10,
            pages: 2,
            heroes: [
                {
                    id: '1',
                    name: 'Clark Kent',
                    slug: 'clark-kent',
                    alias: 'Superman',
                    powers: ['Súper fuerza', 'Vuelo', 'Visión de calor', 'Visión de rayos X', 'Invulnerabilidad', 'Súper velocidad'],
                    description: 'El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.',
                    strength: 10,
                    intelligence: 8,
                    speed: 9,
                    durability: 10,
                    team: 'Liga de la Justicia',
                    image: '1.jpeg',
                    firstAppearance: '1938',
                    status: 'Active',
                }
            ],
        });

        const heroes = await getHeroesByPageAction(1);

        expect(heroes).toStrictEqual({
            total: 10,
            pages: 2,
            heroes: [
                {
                    id: '1',
                    name: 'Clark Kent',
                    slug: 'clark-kent',
                    alias: 'Superman',
                    powers: ['Súper fuerza', 'Vuelo', 'Visión de calor', 'Visión de rayos X', 'Invulnerabilidad', 'Súper velocidad'],
                    description: 'El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.',
                    strength: 10,
                    intelligence: 8,
                    speed: 9,
                    durability: 10,
                    team: 'Liga de la Justicia',
                    image: `${BASE_URL}/images/1.jpeg`,
                    firstAppearance: '1938',
                    status: 'Active',
                }
            ]
        });
    });

    it('should return the correct heroes when page is not a number', async () => {
        const responseobject = {
            total: 10,
            pages: 2,
            heroes: []
        }
        heroesApiMock.onGet('/').reply(200, responseobject);
        heroesApiMock.resetHistory();

        await getHeroesByPageAction('invalid' as unknown as number);

        const params = heroesApiMock.history.get[0].params;
        expect(params).toStrictEqual({
            limit: 6,
            offset: 0,
            category: 'all'
        });
    });
    
    it('should return the correct heroes when page is string number', async () => {
        const responseobject = {
            total: 10,
            pages: 2,
            heroes: []
        }
        heroesApiMock.onGet('/').reply(200, responseobject);
        heroesApiMock.resetHistory();

        await getHeroesByPageAction('5' as unknown as number);

        const params = heroesApiMock.history.get[0].params;
        expect(params).toStrictEqual({
            limit: 6,
            offset: 24,
            category: 'all'
        });
    });

    it('should call the api with the correct params', async () => {
        const responseobject = {
            total: 10,
            pages: 2,
            heroes: []
        }
        heroesApiMock.onGet('/').reply(200, responseobject);
        heroesApiMock.resetHistory();

        await getHeroesByPageAction(2, 10, 'heroes');

        const params = heroesApiMock.history.get[0].params;
        expect(params).toStrictEqual({
            limit: 10,
            offset: 10,
            category: 'heroes'
        });
    });
}); 