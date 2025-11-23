import { Card, CardContent } from '@/components/ui/card';
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { PackageSearch } from 'lucide-react';
import { fetchProducts, fetchCategories } from '@/app/_api';
import { searchParamsCache, serialize } from '../_lib/searchParams';
import type { SearchParams } from 'nuqs/server';

const LIMIT = 10;

type Props = {
  searchParams: Promise<SearchParams>;
};

export async function ProductList({ searchParams }: Props) {
  await searchParamsCache.parse(searchParams);
  const params = searchParamsCache.all();

  const [{ products, total }, categories] = await Promise.all([
    fetchProducts(params),
    fetchCategories(),
  ]);

  const totalPages = Math.ceil(total / LIMIT);
  const categoryMap = new Map(categories.map((c) => [Number(c.id), c.label]));
  const page = params._page;

  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">
        {total} 件中 {(page - 1) * LIMIT + 1}〜{Math.min(page * LIMIT, total)}{' '}
        件を表示
      </p>
      <div className="grid gap-4">
        {products.map((product) => (
          <Card key={product.id} className="py-4">
            <CardContent className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">{product.name}</h3>
                <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {categoryMap.get(Number(product.categoryId)) ?? '不明'}
                </span>
              </div>
              <p className="text-lg font-bold">
                ¥{product.price.toLocaleString()}
              </p>
            </CardContent>
          </Card>
        ))}
        {products.length === 0 && (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <PackageSearch className="size-6" />
              </EmptyMedia>
              <EmptyTitle>該当する商品がありません</EmptyTitle>
              <EmptyDescription>
                検索条件を変更してお試しください
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            {page > 1 && (
              <PaginationItem>
                <PaginationPrevious
                  href={serialize({ ...params, _page: page - 1 })}
                />
              </PaginationItem>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <PaginationItem key={pageNum}>
                  <PaginationLink
                    href={serialize({ ...params, _page: pageNum })}
                    isActive={pageNum === page}
                  >
                    {pageNum}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            {page < totalPages && (
              <PaginationItem>
                <PaginationNext
                  href={serialize({ ...params, _page: page + 1 })}
                />
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
