export enum HookCategory {
  VALIDATION = "Validation",
  WORKFLOW = "Workflow",
  MONITORING = "Monitoring",
  SECURITY = "Security",
  FORMATTING = "Formatting",
  DOCUMENTATION = "Documentation",
  TESTING = "Testing",
  UTILITY = "Utility",
  OTHER = "Other"
}

export interface Hook {
  id: string;
  name: string;
  description: string;
  fullDescription?: string;
  category: HookCategory;
  githubUrl: string;
  author: string;
  stars?: number;
  tags?: string[];
  createdAt?: string;
}
