import ExperienceCard from "../../components/experience/ExperienceCard";
import { experienceData } from "../../data/experience";

export default function ExperienceTimeline() {
  return (
    <ol
      data-reveal
      className="border-border relative space-y-8 border-l pl-6 sm:pl-8"
    >
      {experienceData.map((experience) => (
        <ExperienceCard key={experience.id} experience={experience} />
      ))}
    </ol>
  );
}
