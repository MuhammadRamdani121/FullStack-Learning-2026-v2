import SkillCard from "../../components/skills/SkillCard";
import { skillCategories } from "../../data/skills";

export default function SkillsGrid() {
  return (
    <ul
      data-reveal
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {skillCategories.map((category) => (
        <li key={category.id}>
          <SkillCard category={category} />
        </li>
      ))}
    </ul>
  );
}
