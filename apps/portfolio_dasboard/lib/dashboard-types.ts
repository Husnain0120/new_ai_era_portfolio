export type Project = {
  id: string;
  index: string;
  kicker: string;
  rightLabel: string;
  title: string;
  desc: string;
  windowTitle: string;
  image: string;
  imageBadge: string;
  imageBadge2: string;
  imageFooter: string;
  tags: string[];
  featured: boolean;
  liveUrl: string;
  repoUrl: string;
  codeUrl: string;
};

export type SkillAccent = 'gold' | 'green' | 'purple' | 'amber';

export type SkillCardData = {
  id: string;
  index: string;
  code: string;
  title: string;
  desc: string;
  items: string[];
  accent: SkillAccent;
  isProfileCard: boolean;
  links: { label: string; url: string }[];
};

export type TabKey =
  | 'projects'
  | 'skills'
  | 'hero'
  | 'intro'
  | 'music'
  | 'about'
  | 'process'
  | 'numbers'
  | 'journey'
  | 'contact'
  | 'activity';

export type TabDef = {
  key: TabKey;
  label: string;
  hint: string;
  enabled: boolean;
};
