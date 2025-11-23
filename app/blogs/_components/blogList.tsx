import Link from 'next/link';
import { fetchBlogs } from '../../_api';

export const BlogList = async () => {
  const blogs = await fetchBlogs();
  return (
    <ul className="space-y-4 w-full">
      {blogs.map((blog) => (
        <Link key={blog.id} href={`/blogs/${blog.id}`}>
          <li className="border p-4 mb-4 rounded-lg shadow-sm w-full">
            <h2>{blog.title}</h2>
            <p>{blog.body}</p>
          </li>
        </Link>
      ))}
    </ul>
  );
};
