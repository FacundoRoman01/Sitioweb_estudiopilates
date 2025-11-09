import { motion } from "framer-motion";
import "../css/ClassSchedule.css"; // Asegúrate de que la ruta es correcta

// Datos de programación de clases
const scheduleData = [
  {
    day: "Lunes",
    classes: [
      { time: "07:00 AM", duration: "60 min", name: "Pilates para principiantes", instructor: "Emily Carter" },
      { time: "14:00 PM", duration: "60 min", name: "Pilates para principiantes", instructor: "Emily Carter" },
    ],
  },
  {
    day: "Martes",
    classes: [
      { time: "07:00 AM", duration: "60 min", name: "Estiramiento y movilidad", instructor: "Jake Rivera" },
      { time: "14:00 PM", duration: "60 min", name: "Estiramiento y movilidad", instructor: "Jake Rivera" },
    ],
  },
  {
    day: "Miércoles",
    classes: [
      { time: "07:00 AM", duration: "60 min", name: "Pilates para surfistas", instructor: "Jake Rivera" },
      { time: "14:00 PM", duration: "60 min", name: "Pilates para surfistas", instructor: "Jake Rivera" },
    ],
  },
  {
    day: "Jueves",
    classes: [
      { time: "07:00 AM", duration: "60 min", name: "Fuerza y poder", instructor: "Sophie Lin" },
      { time: "14:00 PM", duration: "60 min", name: "Estiramiento y movilidad", instructor: "Sophie Lin" },
    ],
  },
  {
    day: "Viernes",
    classes: [
      { time: "07:00 AM", duration: "60 min", name: "Estiramiento y movilidad", instructor: "Jake Rivera" },
      { time: "14:00 PM", duration: "60 min", name: "Estiramiento y movilidad", instructor: "Jake Rivera" },
    ],
  },
];

// Componente principal
const ClassSchedule = () => {
  return (
    <div className="schedule-page-container">
      <section className="schedule-section">
        <div className="schedule-max-width">
          {/* Encabezado */}
          <div className="schedule-header">
            {/* ✨ Animación del título */}
            <motion.h2
              className="schedule-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              Horario de Clases
            </motion.h2>

            {/* ✨ Animación del subtítulo */}
            <motion.p
              className="schedule-subtitle"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              Encuentra y reserva la clase que mejor se adapte a tu calendario
            </motion.p>
          </div>

          {/* Contenedor de días */}
          <div className="schedule-card">
            {scheduleData.map((daySchedule, dayIndex) => (
              <div
                key={daySchedule.day}
                className={`schedule-day-block ${
                  dayIndex !== 0 ? "schedule-day-block--spacer" : ""
                }`}
              >
                <h3 className="schedule-day-title">{daySchedule.day}</h3>

                <div className="schedule-class-list">
                  {daySchedule.classes.map((classSession, index) => (
                    <div key={index} className="schedule-class-item">
                      <div className="schedule-time">{classSession.time}</div>
                      <div className="schedule-duration">{classSession.duration}</div>
                      <div className="schedule-name">{classSession.name}</div>
                      <div className="schedule-instructor">
                        {classSession.instructor}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Botón de reserva */}
          <div className="schedule-button-container">
            <button className="boton-reserva">Reserva una clase</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClassSchedule;
