import EducationCard from "../../components/education/EducationCard";
import { educationData } from "../../data/education";

export default function EducationTimeline() {
  return (
    <ol
      data-reveal
      className="border-border relative space-y-8 border-l pl-6 sm:pl-8"
    >
      {educationData.map((education) => (
        <EducationCard key={education.id} education={education} />
      ))}
    </ol>
  );
}
