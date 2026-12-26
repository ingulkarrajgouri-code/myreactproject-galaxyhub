import KnowledgePage from "../components/KnowledgePage";
import { spaceSections } from "../data/spaceData";
export default function Galaxies() {
  return <KnowledgePage section={spaceSections[1]}/>;
}