import { motion } from "framer-motion";
import { Star } from "lucide-react";
import "../css/Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* ⭐ Valoración con animación */}
        <motion.div
          className="hero-rating"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{
                delay: 0.3 + i * 0.1,
                type: "spring",
                stiffness: 250,
              }}
              viewport={{ once: true }}
            >
              <Star size={24} className="star-icon" aria-hidden="true" />
            </motion.div>
          ))}
        </motion.div>

        <p className="hero-rating-text">4.9/5 con más de 300 reseñas</p>

        {/* 🧘 Título con animación al entrar */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Estudio de Pilates Moderno
        </motion.h1>

        <h2 className="hero-subtitle">para cuerpo y mente</h2>

        <p className="hero-description">
          Sentite fuerte, movete libremente y recuperá el equilibrio con Body & Mind Pilates.
        </p>

        <button className="hero-button">Reservar una clase</button>
      </div>
    </section>
  );
};

export default Hero;
