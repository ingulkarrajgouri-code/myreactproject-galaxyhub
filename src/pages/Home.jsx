import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Orbit, Star, Telescope, Sparkles } from "lucide-react";
import { galleryImages, spaceSections } from "../data/spaceData";
import TopicCard from "../components/TopicCard";
export default function Home() {
  const [heroImage] = useState(
    () => galleryImages[Math.floor(Math.random() * galleryImages.length)]
  );
  return (
    <div className="page-content">
      <section className="hero">
        <div className="hero-content">
          <h1>Explore the Universe.<br/><span>Discover the Unknown.</span></h1>
          <p>From distant galaxies to mysterious black holes, begin your journey through the wonders of space.</p>
          <Link to="/galaxies" className="primary-btn">Start Exploring <ArrowRight size={17}/></Link>
        </div>
        <img className="hero-img" src={heroImage.image} alt={heroImage.title}/>
      </section>
      <section className="home-topics">
        <div className="section-heading">
          <div><h2>Discover Space</h2></div>
        </div>
        <div className="topic-grid">
          {spaceSections.map((section, index) => (
            <Link to={`/${section.id}`} className="home-topic-link" key={section.id}>
              <TopicCard topic={{ title: section.title, description: section.description, fact: section.topics[0].fact}} index={index}/>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}