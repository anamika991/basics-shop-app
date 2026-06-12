import type { Product } from '../types';

const BASE_URL = 'https://fakestoreapi.com';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`The API returned ${response.status}. Try again in a bit.`);
  }
  return response.json();
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`);
  return handleResponse<Product[]>(response);
}

export async function fetchProduct(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  return handleResponse<Product>(response);
}

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/products/categories`);
  return handleResponse<string[]>(response);
}
