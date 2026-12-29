import PropertyCard from "./PropertyCard";
import properties from "../data/properties";

function PropertiesSection() {
  return (
    <section className="properties-section">
      <div className="section-title">
        <h3>Alojamientos disponibles</h3>
        <p>Primeros pasos con React: estructura visual en JSX.</p>
      </div>

      <div className="properties-grid">
        {properties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>
    </section>
  );
}

export default PropertiesSection;