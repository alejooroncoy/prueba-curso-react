import { useRef } from "react";
import "../styles/GalleryForniteApi.css";
import LazyImg from "./LazyImg";

export const GalleryForniteApi = () => {
    const images = useRef<string[]>(Array.from({ length: 60 }, (_, i) => `https://picsum.photos/400/400?random=${i + 1}`));
    return (
        <div>
            <h2> Opcion Javascript API:</h2>
            <div className="gallery-fortnite-container">

                {images.current.map((image) => (
                    <LazyImg key={image} width={320} height={320} src={image} alt="Fornite Shop" />
                ))}
            </div>
            <h2> Opcion Nativa Web:</h2>
            <div className="gallery-fortnite-container">
                {images.current.map((image) => (
                    <img key={image} loading="lazy" width={320} height={320} src={image} alt="Fornite Shop" />
                ))}
            </div>
        </div>
    );
}