// HeroGallery.jsx (Tu código)
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import "../css/HeroGallery.css"; // ¡Aquí aplicaremos el estilo!

const HeroGallery = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Animación de escala al hacer scroll (Framer Motion)
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1.5]);

  const images = [
    {
      src: "https://framerusercontent.com/images/u36gRxb1mwCJiNoNONxGdVXd244.jpg?scale-down-to=1024&width=7008&height=4672",
      alt: "Pilates instructor helping client",
      // Ajusto las dimensiones para que el diseño coincida mejor con la imagen original
      style: { width: "300px", height: "450px" }, 
    },
    {
      src: "https://framerusercontent.com/images/ch7srZogrE6gbqFwJC9k4qE9ww.jpg?scale-down-to=512&width=1920&height=1280",
      alt: "Modern Pilates studio",
      style: { width: "450px", height: "450px" },
    },
    {
      src: "https://framerusercontent.com/images/wo4xuLK71LCULfW23v2TytiinK0.jpg?scale-down-to=1024&width=1920&height=2880",
      alt: "Personal Pilates training session",
      style: { width: "300px", height: "450px" },
    },
  ];

  return (
    <section className="hero-gallery" ref={containerRef}>
      <motion.div className="gallery-container" style={{ scale }}>
        {images.map((img, index) => (
          <div
            key={index}
            className="gallery-item"
            style={img.style}
          >
            <img src={img.src} alt={img.alt} className="gallery-image" />
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default HeroGallery;