import KnowledgePage from "../components/KnowledgePage";
import { spaceSections } from "../data/spaceData";
export default function SolarSystem() {
  return <KnowledgePage section={spaceSections[0]}/>;
}