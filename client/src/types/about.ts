
export type Education = {
  degree: string;
  institution: string;
  period: string;
  location: string;
};

export type Experience = {
  position: string;
  institution: string;
  period: string;
  location: string;
  description: string;
};

export type About = {
  personalInfo: string;
  education: Education[];
  experience: Experience[];
  projectPurpose: string;
  technologies: string[];
  repositoryUrl: string;
};
