import { Outlet } from 'react-router-dom';
import { CartDrawer } from '../cart/CartDrawer';
import { Header } from './Header';
import styles from './Layout.module.scss';

export function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <CartDrawer />
    </div>
  );
}
