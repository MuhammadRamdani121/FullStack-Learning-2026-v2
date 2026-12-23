import SkillCard from "../../components/skills/SkillCard";
import { skillCategories } from "../../data/skills";

export default function SkillsGrid() {
  return (
    <ul className="flex flex-wrap justify-center gap-5">
      {skillCategories.map((category) => (
        <li
          key={category.id}
          className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
          data-reveal
        >
          <SkillCard category={category} />
        </li>
      ))}
    </ul>
  );
}
