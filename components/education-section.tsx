import { Title } from "@/components/motion";

interface Entry {
  title: string;
  place: string;
  detail: string;
}

const EDUCATION: Entry[] = [
  {
    title: "BS Artificial Intelligence",
    place: "University of Engineering and Technology (UET), Lahore",
    detail: "2025 to 2029, in progress",
  },
  {
    title: "Intermediate",
    place: "Government College University (GCU), Lahore",
    detail: "2022 to 2024, 971 out of 1200, grade A+",
  },
];

const EXPERIENCE: Entry[] = [
  {
    title: "AI intern",
    place: "National Centre of Artificial Intelligence (NCAI), UET Lahore",
    detail: "January to March 2026, working on computer vision, including the EyeScan pipeline",
  },
  {
    title: "Cloud computing intern",
    place: "2B Vision Software House, with NAVTTC",
    detail: "Six months of cloud deployment on AWS: EC2, S3 and IAM",
  },
];

function Timeline({ heading, entries }: { heading: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className="subtitle" data-reveal>
        {heading}
      </h3>
      <ul className="timeline mt-8 space-y-10">
        {entries.map((entry) => (
          <li key={entry.title} data-reveal="stop">
            <h4 className="text-xl font-semibold tracking-tight sm:text-2xl">{entry.title}</h4>
            <p className="mt-1.5 text-wall">{entry.place}</p>
            <p className="mt-1 text-base text-wall">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="bg-ink py-24 text-white sm:py-32" aria-labelledby="education-title">
      <div className="wrap">
        <Title id="education-title">Education and experience</Title>
        <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Timeline heading="Education" entries={EDUCATION} />
          <Timeline heading="Experience" entries={EXPERIENCE} />
        </div>
      </div>
    </section>
  );
}
