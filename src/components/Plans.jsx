import { motion } from "framer-motion";
import "../css/Plans.css"; // Importa el archivo CSS

const planes = [
  {
    titulo: "Sesión única",
    descripcion: "Puedes venir a una clase cuando quieras.",
    precio: "$25",
    detalle: "Pago único",
    popular: false,
  },
  {
    titulo: "Paquete de 5 clases",
    descripcion: "Opción flexible, válida por 1 mes.",
    precio: "$100",
    detalle: "Válido por 3 meses",
    popular: true,
  },
  {
    titulo: "Mensualidad ilimitada",
    descripcion: "Accede a todas las clases, sin límites.",
    precio: "$180",
    detalle: "Facturación mensual",
    popular: false,
  },
];

const Plans = () => {
  return (
    <div className="precios-container">
      {/* ✨ Animaciones para título y subtítulo */}
      <motion.h1
        className="precios-titulo"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Precios
      </motion.h1>

      <motion.p
        className="precios-subtitulo"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Elige el plan que mejor se adapte a tus necesidades. Paga por sesión,
        contrata un paquete o disfruta de sesiones ilimitadas.
      </motion.p>

      {/* Tarjetas de planes */}
      <div className="planes-grid">
        {planes.map((plan, index) => (
          <div
            key={index}
            className={`plan-card ${plan.popular ? "plan-card--popular" : ""}`}
          >
            {plan.popular && <span className="popular-badge">Más popular</span>}

            <h2 className="plan-titulo">{plan.titulo}</h2>
            <p className="plan-descripcion">{plan.descripcion}</p>

            <div className="plan-precio-box">
              <span className="plan-precio">{plan.precio}</span>
            </div>

            <p className="plan-detalle">{plan.detalle}</p>
          </div>
        ))}
      </div>

      <button className="boton-reserva">Reserva una clase</button>
    </div>
  );
};

export default Plans;
