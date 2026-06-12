import styles from './CategoryFilter.module.scss';

interface CategoryFilterProps {
  categories: string[];
  selected: string | null;
  onChange: (category: string | null) => void;
}

export function CategoryFilter({ categories, selected, onChange }: CategoryFilterProps) {
  return (
    <div className={styles.filter} role="group" aria-label="Filter by category">
      <button
        type="button"
        className={`${styles.chip} ${selected === null ? styles.active : ''}`}
        onClick={() => onChange(null)}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`${styles.chip} ${selected === category ? styles.active : ''}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
