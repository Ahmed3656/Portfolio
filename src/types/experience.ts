export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  team?: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};
