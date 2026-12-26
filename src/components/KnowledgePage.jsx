import { useState } from "react";
import { Search } from "lucide-react";
import SectionHeader from "./SectionHeader";
import TopicCard from "./TopicCard";
export default function KnowledgePage({ section }) {
  const [search, setSearch] = useState("");
  const filteredTopics = section.topics.filter((topic) =>
    topic.title.toLowerCase().includes(search.toLowerCase()) ||
    topic.description.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="page-content">
      <div className="knowledge-hero">
        <img src={section.image} alt={section.title}/>
        <div className="knowledge-overlay">
            <h2>{section.title}</h2>
          <p>{section.description}</p>
        </div>
      </div>
      <div className="knowledge-heading">
        <div><h2>Explore Topics</h2></div>
      </div>
      <div className="topic-grid">
        {filteredTopics.map((topic, index) => (
          <TopicCard key={topic.title} topic={topic} index={index}/>
        ))}
      </div>
      {filteredTopics.length === 0 && (<p className="empty-message">No matching topics found.</p>)}
    </div>
  );
}