import { Card, CardContent } from '@/components/ui/card';

export function SearchSkeleton() {
  return (
    <Card>
      <CardContent className="animate-pulse space-y-4">
        {/* 検索 */}
        <div className="space-y-2">
          <div className="h-4 w-8 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-10 w-full rounded-md bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* カテゴリとソート */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="h-4 w-12 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-10 w-full rounded-md bg-gray-200 dark:bg-gray-800" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-12 rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-10 w-full rounded-md bg-gray-200 dark:bg-gray-800" />
          </div>
        </div>

        {/* 価格帯 */}
        <div className="space-y-4">
          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* リセットボタン */}
        <div className="h-10 w-full rounded-md bg-gray-200 dark:bg-gray-800" />
      </CardContent>
    </Card>
  );
}
