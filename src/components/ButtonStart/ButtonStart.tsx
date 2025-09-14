import styles from './ButtonStart.module.scss';

interface ButtonStartProps {
  startRound: () => void;
  spinning: boolean;
  countdown: number | null;
}

const ButtonStart = ({ startRound, spinning, countdown }: ButtonStartProps) => {
  return (
    <button
      onClick={startRound}
      disabled={spinning || countdown !== null}
      className={styles.buttonStart}
    >
      Старт
    </button>
  );
};

export default ButtonStart;
