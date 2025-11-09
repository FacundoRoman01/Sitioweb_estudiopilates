import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";
import "../css/Instructors.css";

const emilyImage =
  "https://framerusercontent.com/images/sXz0Idz6aFanYL1ZqDcFYIxv0.jpg?scale-down-to=1024&width=1348&height=1459";
const jakeImage =
  "https://framerusercontent.com/images/UIRIBQ1ZFXgrJ3FEmfMuVjq120.jpg?scale-down-to=512&width=1920&height=1280";
const sophieImage =
  "https://framerusercontent.com/images/U0Z1M9za9nYkKCN2PvFL5YXtARI.jpg?scale-down-to=1024&width=1920&height=2880";

const instructors = [
  {
    name: "Emily Carter",
    specialty:
      "Restorative & core strength specialist (teaches beginner & reformer)",
    image: emilyImage,
    socials: {
      instagram: "#",
    },
  },
  {
    name: "Jake Rivera",
    specialty:
      "Dynamic & surf training (teaches Pilates for surfers & strength flow)",
    image: jakeImage,
    socials: {
      instagram: "#",
    },
  },
  {
    name: "Sophie Lin",
    specialty:
      "Flexibility & posture coach (teaches stretch & mobility Pilates)",
    image: sophieImage,
    socials: {
      instagram: "#",
    },
  },
];

const Instructors = () => {
  return (
    <section className="instructors-section">
      <div className="instructors-container">
        <div className="instructors-header">
          {/* ✨ Animación del título */}
          <motion.h2
            className="instructors-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Meet your instructors
          </motion.h2>

          {/* ✨ Animación de la descripción */}
          <motion.p
            className="instructors-description"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Certified instructors who bring energy, experience, and a personal
            touch to every session.
          </motion.p>
        </div>

        <div className="instructors-grid">
          {instructors.map((instructor, index) => (
            <div key={index} className="instructor-card">
              <div className="instructor-image-wrapper">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="instructor-image"
                />
              </div>

              <h3 className="instructor-name">{instructor.name}</h3>

              <p className="instructor-specialty">{instructor.specialty}</p>

              <div className="instructor-socials">
                {instructor.socials.instagram && (
                  <a
                    href={instructor.socials.instagram}
                    className="social-link"
                    aria-label="Instagram"
                  >
                    <Instagram className="social-icon" />
                  </a>
                )}
                {instructor.socials.facebook && (
                  <a
                    href={instructor.socials.facebook}
                    className="social-link"
                    aria-label="Facebook"
                  >
                    <Facebook className="social-icon" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instructors;
