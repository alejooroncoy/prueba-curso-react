import { useEffect, useRef } from "react";

const LazyImg = ({ src, alt, width, height }: { src: string, alt: string, width: number, height: number }) => {
  const refImg = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLImageElement).src = (entry.target as HTMLImageElement).dataset.src as string;
        }
      })
    })

    observer.observe(refImg.current as Element);

    return () => {
      observer.disconnect();
    }
  }, [src]);

  return (
    <img ref={refImg} data-src={src} alt={alt} width={width} height={height} className="lazy-img" />
  )
}

export default LazyImg;