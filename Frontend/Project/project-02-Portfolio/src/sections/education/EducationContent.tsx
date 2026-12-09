interface EducationContentProps {
  description: string;
}

export default function EducationContent({
  description,
}: EducationContentProps) {
  return (
    <p className="text-text-secondary mt-4 text-sm leading-relaxed sm:text-base">
      {description}
    </p>
  );
}
