export interface Experience {
  id: string;
  company: string;
  position: string;
  date: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  date: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface ResumeData {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
}
