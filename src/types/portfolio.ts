export type Lang = 'en' | 'vi';

export interface BiText {
  en: string;
  vi: string;
}

export type ServiceId = 'business-apps' | 'website-dev' | 'custom-fullstack';

export type ProjectCategoryKey =
  | 'business-apps'
  | 'website-dev'
  | 'custom-fullstack';

export interface ServiceItem {
  id: ServiceId;
  code: string;
  name: BiText;
  shortDescription: BiText;
  businessProblems: BiText[];
  useCases: BiText[];
  technologies: string[];
  relatedProjectSlugs: string[];
  ctaLabel: BiText;
}

export interface RepoLink {
  label: BiText;
  url: string;
}

export interface ProjectCaseStudy {
  businessProblem: BiText;
  targetUsers: BiText;
  solutionOverview: BiText;
  implementedFunctionality: BiText[];
  proposedFutureImprovements: BiText[];
  frontendImplementation: BiText;
  backendImplementation: BiText;
  databaseDesign: BiText;
  architecture: BiText;
  technicalDecisions: BiText[];
  challengesAndSolutions: {
    challenge: BiText;
    solution: BiText;
  }[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: BiText;
  shortDescription: BiText;
  categoryLabel: BiText;
  serviceCategories: ProjectCategoryKey[];
  roleLabel: BiText;
  ownershipType: 'team' | 'personal';
  period: string;
  screenshot: string;
  secondaryScreenshot?: string;
  screenshotCaption: BiText;
  mainFeatures: BiText[];
  techStack: string[];
  githubRepos: RepoLink[];
  liveDemoUrl?: string;
  liveDemoStatusNote?: BiText;
  caseStudy: ProjectCaseStudy;
}
