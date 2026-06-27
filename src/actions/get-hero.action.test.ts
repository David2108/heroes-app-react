import { describe, expect, it } from "vitest";
import { getHeroAction } from "./get-hero.action";

describe('getHeroAction', () => {
    it('should fetch hero data and return with complete image URL', async () => {
        const hero = await getHeroAction('bruce-wayne');

        expect(hero).toStrictEqual({
            id: '2',
            name: 'Bruce Wayne',
            slug: 'bruce-wayne',
            alias: 'Batman',
            powers: [
                'Artes marciales',
                'Habilidades de detective',
                'Tecnología avanzada',
                'Sigilo',
                'Genio táctico'
            ],
            description: 'El Caballero Oscuro de Ciudad Gótica, que utiliza el miedo como arma contra el crimen y la corrupción.',
            strength: 6,
            intelligence: 10,
            speed: 6,
            durability: 7,
            team: 'Liga de la Justicia',
            image: 'http://localhost:3001/images/2.jpeg',
            firstAppearance: '1939',
            status: 'Active',
            category: 'Hero',
            universe: 'DC'
        });

        expect(hero).toBeDefined();
        expect(hero.image).toContain('http://localhost:3001/images/');
        expect(hero.image).toContain('2.jpeg');
    });
    it('should throw an error if hero is not found', async () => {
        await expect(getHeroAction('batman'))
            .rejects.toThrow('Request failed with status code 404');
    });
});