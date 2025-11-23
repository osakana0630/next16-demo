import {
  createSearchParamsCache,
  createSerializer,
  parseAsInteger,
  parseAsString,
} from 'nuqs/server';

export const searchParamsParser = {
  name: parseAsString.withDefault(''),
  categoryId: parseAsInteger,
  _sort: parseAsString.withDefault('name'),
  price_gte: parseAsInteger.withDefault(0),
  price_lte: parseAsInteger.withDefault(50000),
  _page: parseAsInteger.withDefault(1),
};

export const searchParamsCache = createSearchParamsCache(searchParamsParser);
export const serialize = createSerializer(searchParamsParser);
