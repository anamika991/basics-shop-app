import { useEffect, useMemo, useState } from 'react';
import { CategoryFilter } from '../components/products/CategoryFilter';
import { ProductGrid } from '../components/products/ProductGrid';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { fetchCategories, fetchProducts } from '../services/api';
import type { Product } from '../types';
import styles from './HomePage.module.scss';

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = () => {
    setLoading(true);
    setError(null);

    Promise.all([fetchProducts(), fetchCategories()])
      .then(([productList, categoryList]) => {
        setProducts(productList);
        setCategories(categoryList);
      })
      .catch((err: Error) => {
        setError(
          err.message || "Products didn't load. Check your connection and hit retry."
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  if (loading) {
    return (
      <div className={styles.centered}>
        <LoadingSpinner message="Fetching products…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.centered}>
        <ErrorMessage
          title="Couldn't load products"
          message={error}
          onRetry={loadData}
        />
      </div>
    );
  }

  return (
    <>
      <header className={styles.pageHeader}>
        <h1 className={styles.heading}>Shop</h1>
        <p className={styles.subtext}>Filter by category to narrow things down.</p>
      </header>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      <ProductGrid products={filteredProducts} />
    </>
  );
}
