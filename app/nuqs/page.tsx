import { Suspense } from 'react';
import { ProductList } from './_components/ProductList';
import { ProductListSkeleton } from './_components/ProductListSkeleton';
import { SearchSkeleton } from './_components/SearchSkeleton';
import { SearchWithCategories } from './_components/SearchWithCategories';
import type { SearchParams } from 'nuqs/server';

type PageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function NuqsPage({ searchParams }: PageProps) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-3xl space-y-4 bg-white p-8 dark:bg-black">
      <h1 className="text-2xl font-bold">nuqs デモ - ECサイト</h1>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        検索・フィルター・ソートの状態がURLに同期されます
      </p>
      <Suspense fallback={<SearchSkeleton />}>
        <SearchWithCategories />
      </Suspense>
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
