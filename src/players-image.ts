// Vite: импорт всех изображений из папки images
const images = import.meta.glob('./assets/images/*.png', { eager: true });
const players = Object.values(images).map(
  (mod: unknown) => (mod as { default: string }).default
);

export default players;
