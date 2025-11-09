import React, { useState } from "react";
import { motion } from "framer-motion";
import "../css/FAQ.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "¿Cómo puedo reservar una clase?",
      answer:
        "Puedes reservar una clase a través de nuestra página web, llamando directamente al estudio o mediante nuestra aplicación móvil. Te recomendamos reservar con anticipación para asegurar tu lugar.",
    },
    {
      question: "¿Necesito experiencia previa en Pilates?",
      answer:
        "No, no necesitas experiencia previa. Nuestras clases están diseñadas para todos los niveles, desde principiantes hasta avanzados. Nuestros instructores adaptarán los ejercicios según tus necesidades y nivel.",
    },
    {
      question: "¿Qué debo llevar?",
      answer:
        "Te recomendamos traer ropa cómoda y ajustada que permita movimiento libre, una toalla pequeña y una botella de agua. Nosotros proporcionamos los equipos y mat necesarios para la clase.",
    },
    {
      question: "¿Ofreces sesiones privadas?",
      answer:
        "Sí, ofrecemos sesiones privadas one-on-one con nuestros instructores certificados. Las sesiones privadas te permiten recibir atención personalizada y trabajar en objetivos específicos.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* Animación del título */}
        <motion.h2
          className="faq-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Preguntas frecuentes
        </motion.h2>

        {/* Lista animada */}
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className={`faq-item ${openIndex === index ? "active" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span className="faq-icon">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
                <span className="faq-question-text">{faq.question}</span>
              </button>

              <div className="faq-answer">
                <div className="faq-answer-content">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
