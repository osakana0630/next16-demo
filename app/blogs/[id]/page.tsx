import { fetchBlog } from '@/app/_api';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ id: number }>; // Promiseを付与
};

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const blog = await fetchBlog(id);

  if (!blog) {
    notFound();
  }

  return (
    <div className="mx-auto min-h-screen w-full max-w-3xl p-8 space-y-4 bg-white dark:bg-black">
      <h1 className="font-bold text-2xl mb-4 border-b">🚀 {blog.title}</h1>
      <div className="">{blog.body}</div>
    </div>
  );
}
