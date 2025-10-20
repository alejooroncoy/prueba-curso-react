import { GalleryForniteApi } from "../components/GalleryForniteApi"
import { useEffect } from "react";

export const Home = () => {
  useEffect(() => {
    localStorage.setItem('visits', '1');
  }, []);
  return (
    <main>
      <GalleryForniteApi />
    </main>
  )
}