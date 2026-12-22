import { countries } from '../data/countries';
import type { Country } from '../data/types';
import { normaliseCapital } from './scoring';

const MIN_QUERY_LENGTH = 3;
const MAX_SUGGESTIONS = 8;

/** Countries whose name contains the query, with those starting with it listed first. */
export function suggestCountries(query: string): Country[] {
  const trimmed = query.trim();
  if (trimmed.length < MIN_QUERY_LENGTH) return [];
  const normalised = normaliseCapital(trimmed);
  const starting: Country[] = [];
  const containing: Country[] = [];
  for (const country of countries) {
    const name = normaliseCapital(country.name);
    if (name.startsWith(normalised)) starting.push(country);
    else if (name.includes(normalised)) containing.push(country);
  }
  return [...starting, ...containing].slice(0, MAX_SUGGESTIONS);
}
