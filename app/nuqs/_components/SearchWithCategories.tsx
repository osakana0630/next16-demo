import { fetchCategories } from '@/app/_api';
import { Search } from './Search';

export async function SearchWithCategories() {
  const categories = await fetchCategories();
  return <Search categories={categories} />;
}
