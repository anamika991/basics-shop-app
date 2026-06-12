import styles from './LoadingSpinner.module.scss';

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = 'One moment…' }: LoadingSpinnerProps) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.spinner} aria-hidden="true" />
      <p className={styles.message}>{message}</p>
    </div>
  );
}
