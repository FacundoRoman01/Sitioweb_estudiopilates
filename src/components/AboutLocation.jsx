import { motion } from "framer-motion";
import "../css/AboutLocation.css";

const AboutLocation = () => {
  return (
    <section className="about-location">
      <div className="about-container">
        {/* Animación solo en el título y descripción */}
        <motion.h2
          className="about-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Sobre nosotros y nuestra ubicación
        </motion.h2>

        <motion.p
          className="about-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Somos un estudio de Pilates ubicado en Mar del Plata, Argentina,
          dedicado a ayudarte a sentirte increíble en tu cuerpo. Ya sea que
          busques aliviar el estrés, ganar fuerza o mejorar tu movilidad, nuestras
          puertas están abiertas para vos.
        </motion.p>

        <div className="location-card">
          <div className="location-header">
            <div className="location-icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <p className="location-address">Mar del Plata, Buenos Aires</p>
          </div>

          <div className="map-placeholder">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100584.75238017399!2d-57.68293430872432!3d-38.01740265602015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584d94d19d34209%3A0xdd9670804bfed126!2sMar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1762711357216!5m2!1ses!2sar"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutLocation;
