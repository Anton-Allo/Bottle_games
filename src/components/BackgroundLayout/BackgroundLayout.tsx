import type { ReactNode } from 'react';
import styles from './BackgroundLayout.module.scss';

interface BackgroundLayoutProps {
  children: ReactNode;
}

export const BackgroundLayout = ({ children }: BackgroundLayoutProps) => {
  return (
    <>
      <div className={styles['background-layout']}>
        <div className={styles['background-image']}></div>
        {children}
      </div>
    </>
  );
};
