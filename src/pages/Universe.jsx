import KnowledgePage from "../components/KnowledgePage";
import { spaceSections } from "../data/spaceData";
export default function Universe() {
  return <KnowledgePage section={spaceSections[4]}/>;
}