import type { Photo } from './photography';

type Props = {
  photo: Photo;
  className?: string;
  priority?: boolean;
  sizes?: string;
  detail?: boolean;
};

export function ResponsiveImage({ photo, className = '', priority = false, sizes = '100vw', detail = false }: Props) {
  const base = `/images/void-form/${photo.image}`;
  return (
    <picture className={`vf-picture ${className}`}>
      <source
        type="image/webp"
        srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-1800.webp 1800w`}
        sizes={sizes}
      />
      <img
        src={`${base}-960.jpg`}
        srcSet={`${base}-480.jpg 480w, ${base}-960.jpg 960w, ${base}-1800.jpg 1800w`}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={detail ? `Detail crop of the same reference photograph. ${photo.alt}` : photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
