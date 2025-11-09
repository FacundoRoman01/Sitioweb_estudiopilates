import { motion } from "framer-motion";
import "../css/OurStudio.css";

const OurStudio = () => {
  const features = [
    {
      id: 1,
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
          <path d="M12 9a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0v-4a3 3 0 0 1 3-3z" />
          <path d="M5 14a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3" />
        </svg>
      ),
      title: "Un ambiente acogedor",
      description:
        "Tonos suaves, materiales naturales y un diseño cálido crean un espacio tranquilo donde podés concentrarte, relajarte y sentirte como en casa.",
    },
    {
      id: 2,
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ),
      title: "Luz natural y cálida",
      description:
        "Grandes ventanales y una iluminación suave llenan el estudio de energía, creando el equilibrio perfecto de luz para el movimiento y la conexión.",
    },
    {
      id: 3,
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2 L14.5 8.5 L21 9.5 L16.5 14 L18 21 L12 17.5 L6 21 L7.5 14 L3 9.5 L9.5 8.5 Z" />
          <path d="M16 2 L17 5 L20 5.5" />
        </svg>
      ),
      title: "Equipamiento de última generación",
      description:
        "Utilizamos reformers y accesorios de alta calidad para ofrecer entrenamientos fluidos y efectivos en todos los niveles, desde principiantes hasta avanzados.",
    },
  ];

  return (
    <section className="our-studio">
      <div className="container">
        {/* Animación solo en el título y descripción */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Nuestro estudio
        </motion.h2>

        <motion.p
          className="section-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Diseñamos Body & Mind Pilates para que sea más que un espacio de
          entrenamiento: es un lugar para sentirte fuerte, relajado e inspirado.
          Nuestro estudio cuenta con:
        </motion.p>

        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="icon-wrapper">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStudio;
