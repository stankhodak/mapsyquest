import { describe, expect, it } from 'vitest';
import { suggestCountries } from '../countrySearch';

const names = (query: string) => suggestCountries(query).map((c) => c.name);

describe('suggestCountries', () => {
  it('lists countries starting with the typed letters before those containing them', () => {
    expect(names('ger')).toEqual(['Germany', 'Algeria', 'Niger', 'Nigeria']);
    expect(names('guinea')).toEqual(['Guinea', 'Guinea-Bissau', 'Equatorial Guinea', 'Papua New Guinea']);
  });

  it('ignores capitalisation, accents and surrounding spaces', () => {
    expect(names('GER')).toEqual(names('ger'));
    expect(names(' Ger ')).toEqual(names('ger'));
    expect(names('sao')[0]).toBe('São Tomé and Príncipe');
  });

  it('still finds countries by a later word', () => {
    expect(names('korea')).toEqual(['North Korea', 'South Korea']);
  });

  it('suggests nothing before three letters', () => {
    expect(names('ge')).toEqual([]);
    expect(names('ge ')).toEqual([]);
  });

  it('caps the list without dropping a starting match for a middle one', () => {
    expect(names('lan')).toHaveLength(8);
    expect(names('mal').slice(0, 5)).toEqual(['Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta']);
  });
});
