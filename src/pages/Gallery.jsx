import { galleryImages } from "../data/spaceData";
import SectionHeader from "../components/SectionHeader";
export default function Gallery() {
  return (
    <div className="page-content">
      <SectionHeader title="Astronomy Gallery" description="Explore beautiful views of galaxies, stars and deep space."/>
      <div className="gallery-grid">
        {galleryImages.map((item, index) => (
          <div className="gallery-card" key={index}>
            <img src={item.image} alt={item.title}/>
            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}