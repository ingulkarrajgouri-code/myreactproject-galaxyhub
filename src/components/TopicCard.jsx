import { BookOpen, ArrowUpRight } from "lucide-react";
export default function TopicCard({ topic, index }) {
  return (
    <article className="topic-card">
      <div className="topic-icon"><BookOpen size={25}/></div>
      <h3>{topic.title}</h3>
      <p>{topic.description}</p>
    </article>
  );
}