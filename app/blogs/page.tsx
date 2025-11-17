import { Suspense } from "react";
import { BlogList } from "./_components/blogList";

export default async function BlogPage() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-3xl p-8 space-y-4 bg-white dark:bg-black">
      <h1 className="font-bold text-2xl mb-4 border-b">記事一覧</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <BlogList />
      </Suspense>
    </div>
  );
}
