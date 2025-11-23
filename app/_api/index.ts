import { Blog } from '../_types/blog';

export async function fetchBlogs(): Promise<Blog[]> {
  // "use cache";
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await res.json();
  return data;
}

export async function fetchBlog(id: number): Promise<Blog> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const data = await res.json();
  return data;
}
