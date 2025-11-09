
import { Leaf } from "lucide-react"; // Importamos un icono (puedes usar Flower, Seedling, etc.)
import '../css/SectionSeparator.css'; 

const SectionSeparator = () => {
  return (
    <div className="separator-line">
      {/* Reemplazamos <img> por el icono de Lucide */}
      <Leaf className="separator-logo" size={40} /> 
      {/* El tamaño se puede ajustar aquí o en el CSS */}
    </div>
  );
};

export default SectionSeparator;