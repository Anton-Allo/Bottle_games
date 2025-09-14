import { useState, useRef, useEffect } from 'react';
import kissSound from './assets/Kiss_sound.mp3';
import './App.css';
import { AnimatePresence } from 'framer-motion';
import players from './players-image';
import { BackgroundLayout } from './components/BackgroundLayout/BackgroundLayout';
import Kiss from './components/Kiss/Kiss';
import Counter from './components/Counter/Counter';
import Avatar from './components/Avatar/Avatar';
import Bottle from './components/Bottle/Bottle';
import ButtonStart from './components/ButtonStart/ButtonStart';
import Timer from './components/Timer/Timer';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [kissCount, setKissCount] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [targetIndex, setTargetIndex] = useState<number | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showKiss, setShowKiss] = useState(false);
  const [angle, setAngle] = useState(0);
  const [avatars, setAvatars] = useState<
    { src: string; x: number; y: number; size: number }[]
  >([]);
  const [center, setCenter] = useState({ cx: 0, cy: 0 });
  const [radius, setRadius] = useState(0);

  const bottleRef = useRef<HTMLImageElement>(null);
  const kissSoundRef = useRef<HTMLAudioElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const recalcAvatars = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const r = Math.min(rect.width, rect.height) * 0.35;

    const avatarSize = r * 0.3;

    const arr = players.map((src, i) => {
      const a = (i / players.length) * 2 * Math.PI;
      const x = cx + (r - avatarSize / 2) * Math.cos(a);
      const y = cy + (r - avatarSize / 2) * Math.sin(a);
      return { src, x, y, size: avatarSize };
    });

    setAvatars(arr);
    setCenter({ cx, cy });
    setRadius(r);
  };

  useEffect(() => {
    recalcAvatars();
    window.addEventListener('resize', recalcAvatars);
    return () => window.removeEventListener('resize', recalcAvatars);
  }, []);

  const startRound = () => setCountdown(3);

  useEffect(() => {
    if (countdown == null) return;
    if (countdown === 0) {
      setCountdown(null);
      spinBottle();
    } else {
      const t = setTimeout(() => setCountdown((c) => (c as number) - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  const getAvatarAngle = (i: number) => {
    const a = avatars[i];
    const dx = a.x - center.cx;
    const dy = a.y - center.cy;
    const rad = Math.atan2(dy, dx);
    return (rad * 180) / Math.PI;
  };

  const spinBottle = () => {
    if (!bottleRef.current) return;
    setSpinning(true);

    let target = activeIndex;
    while (target === activeIndex)
      target = Math.floor(Math.random() * players.length);
    setTargetIndex(target);

    const rotationOffset = 90;
    const avatarDeg = getAvatarAngle(target);
    const targetRotation = avatarDeg + rotationOffset;

    const currentNorm = ((angle % 360) + 360) % 360;
    const delta = (targetRotation - currentNorm + 360) % 360;

    const spins = 360 * 5;
    const finalAngle = angle + spins + delta;

    const anim = bottleRef.current.animate(
      [
        { transform: `translate(-50%, -50%)  rotate(${angle}deg)` },
        { transform: `translate(-50%, -50%)  rotate(${finalAngle}deg)` },
      ],
      {
        duration: 4000,
        easing: 'cubic-bezier(.16,.85,.24,1)',
        fill: 'forwards',
      }
    );

    anim.finished.then(() => {
      setAngle(finalAngle % 360);
      setSpinning(false);
      setShowKiss(true);
      kissSoundRef.current?.play();

      setTimeout(() => {
        setKissCount((c) => c + 1);
        setActiveIndex(target);
        setTargetIndex(null);
        setShowKiss(false);
      }, 2000);
    });
  };

  return (
    <BackgroundLayout>
      <div
        ref={containerRef}
        style={{ width: '100vw', height: '80vh', position: 'relative' }}
      >
        <audio ref={kissSoundRef} src={kissSound} preload="auto" />
      </div>

      <Counter kissCount={kissCount} />
      {avatars.map((a, i) => {
        const isFlying =
          showKiss &&
          (i === activeIndex || (targetIndex !== null && i === targetIndex));
        const isActive = i === activeIndex;

        return (
          <Avatar
            isActive={isActive}
            isFlying={isFlying}
            spinning={spinning}
            showKiss={showKiss}
            setActiveIndex={setActiveIndex}
            a={a}
            center={center}
            currentAvatar={avatars[i]}
            i={i}
            activeIndex={activeIndex}
          />
        );
      })}

      <AnimatePresence>
        {showKiss && <Kiss center={center} radius={radius} />}
      </AnimatePresence>

      <Bottle botRef={bottleRef} center={center} radius={radius} />
      <Timer countdown={countdown} center={center} />

      <ButtonStart
        startRound={startRound}
        spinning={spinning}
        countdown={countdown}
      />
    </BackgroundLayout>
  );
}
