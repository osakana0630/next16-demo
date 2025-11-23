import { Blog } from '../_types/blog';
import { Category } from '../_types/category';
import { Product } from '../_types/product';

const API_BASE_URL = 'http://localhost:50000';

// Blog API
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

// Category API
export async function fetchCategories(): Promise<Category[]> {
  'use cache';
  const res = await fetch(`${API_BASE_URL}/categories`);
  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }
  return res.json();
}

// Product API
export interface ProductFilters {
  name?: string;
  categoryId?: number | null;
  _sort?: string;
  price_gte?: number;
  price_lte?: number;
  _page?: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}

export async function fetchProducts(
  filters?: ProductFilters,
): Promise<ProductsResponse> {
  const params = new URLSearchParams();

  if (filters?.name) params.set('name', filters.name);
  if (filters?.categoryId) params.set('categoryId', String(filters.categoryId));
  if (filters?._sort) params.set('_sort', filters._sort);
  if (filters?.price_gte) params.set('price_gte', String(filters.price_gte));
  if (filters?.price_lte && filters.price_lte < 50000) {
    params.set('price_lte', String(filters.price_lte));
  }

  params.set('_page', String(filters?._page || 1));
  params.set('_per_page', '10');

  const url = `${API_BASE_URL}/products?${params}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const json = await res.json();

  // json-server v1 returns { data, items } for pagination
  if ('data' in json && 'items' in json) {
    return { products: json.data, total: json.items };
  }

  return { products: json, total: json.length };
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error('Failed to fetch product');
  }
  return res.json();
}
