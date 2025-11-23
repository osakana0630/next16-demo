import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export function ProductListSkeleton() {
  return (
    <div>
      <Skeleton className="mb-3 h-5 w-24" />
      <div className="grid gap-4">
        {[...Array(10)].map((_, i) => (
          <Card key={i} className="py-4">
            <CardContent className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-6 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
