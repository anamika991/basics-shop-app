import { Button } from './Button';
import styles from './ErrorMessage.module.scss';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({
  title = "Couldn't load that",
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div className={styles.wrapper} role="alert">
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
