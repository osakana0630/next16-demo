import { Suspense } from 'react';
import { ProductList } from './_components/ProductList';
import { ProductListSkeleton } from './_components/ProductListSkeleton';
import { Search } from './_components/Search';
import { fetchCategories } from '@/app/_api';
import { searchParamsCache } from './_lib/searchParams';
import type { SearchParams } from 'nuqs/server';

type PageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function NuqsPage({ searchParams }: PageProps) {
  await searchParamsCache.parse(searchParams);
  const categories = await fetchCategories();

  return (
    <div className="mx-auto min-h-screen w-full max-w-3xl space-y-4 bg-white p-8 dark:bg-black">
      <h1 className="text-2xl font-bold">nuqs デモ - ECサイト</h1>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        検索・フィルター・ソートの状態がURLに同期されます
      </p>
      <Search categories={categories} />
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList />
      </Suspense>
    </div>
  );
}
