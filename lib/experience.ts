export interface Entry {
  id: string;
  title: string;
  place: string;
  detail: string;
}

export const EDUCATION: Entry[] = [
  {
    id: "edu-uet",
    title: "BS Artificial Intelligence",
    place: "University of Engineering and Technology (UET), Lahore",
    detail: "2025 to 2029, in progress",
  },
  {
    id: "edu-gcu",
    title: "Intermediate",
    place: "Government College University (GCU), Lahore",
    detail: "2022 to 2024, 971 out of 1200, grade A+",
  },
];

export const EXPERIENCE: Entry[] = [
  {
    id: "exp-ncai",
    title: "AI intern",
    place: "National Centre of Artificial Intelligence (NCAI), UET Lahore",
    detail: "January to March 2026, working on computer vision, including the EyeScan pipeline",
  },
  {
    id: "exp-aws",
    title: "Cloud computing intern",
    place: "2B Vision Software House, with NAVTTC",
    detail: "Six months of cloud deployment on AWS: EC2, S3 and IAM",
  },
];
