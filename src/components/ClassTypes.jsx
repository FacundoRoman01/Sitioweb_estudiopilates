import { motion } from "framer-motion";
import "../css/ClassTypes.css";

const classTypes = [
  {
    title: "Pilates para principiantes",
    description:
      "Perfecto para quienes se inician en Pilates. Aprende los fundamentos del movimiento y el control del tronco.",
    image:
      "https://framerusercontent.com/images/wFQXmzOAsPdzOzcN75Klr9cA.jpg?scale-down-to=512&width=1920&height=1280",
  },
  {
    title: "Estiramiento y movilidad",
    description:
      "Una sesión a ritmo más lento para estiramientos profundos, recuperación de lesiones y alineación postural.",
    image:
      "https://framerusercontent.com/images/6ZmswoJmA0kWriFW2ipqCUYCwCA.jpg?scale-down-to=1024&width=1920&height=2880",
  },
  {
    title: "Fuerza y poder",
    description:
      "Clase más intensa centrada en el desarrollo de la fuerza y la resistencia. Para niveles intermedios-avanzados.",
    image:
      "https://framerusercontent.com/images/wo4xuLK71LCULfW23v2TytiinK0.jpg?scale-down-to=1024&width=1920&height=2880",
  },
  {
    title: "Pilates para surfistas",
    description:
      "Diseñado para surfistas que buscan mejorar el equilibrio, la flexibilidad y la prevención de lesiones, especialmente para surfistas.",
    image:
      "https://framerusercontent.com/images/ch7srZogrE6gbqFwJC9k4qE9ww.jpg?scale-down-to=512&width=1920&height=1280",
  },
];

const ClassTypes = () => {
  return (
    <section className="class-types-section">
      <div className="class-types-container">
        <div className="class-types-header">
          {/* ✨ Animación del título */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Tipos de clase
          </motion.h2>

          {/* ✨ Animación del texto */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Elige la clase adecuada para tu cuerpo y tus objetivos.
          </motion.p>
        </div>

        <div className="class-types-grid">
          {classTypes.map((item, index) => (
            <div key={index} className="class-card">
              <div className="class-card-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="class-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassTypes;
