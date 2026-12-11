export type ProjectCategory = 'repository' | 'app' | 'tool';

export type ProjectVisibility = 'public' | 'private';

export interface HubItem {
  id: string;
  name: string;
  repoSlug: string;
  repoUrl: string;
  appUrl: string;
  description: string;
  category: ProjectCategory;
  visibility: ProjectVisibility;
  language: string;
  defaultBranch: string;
  stars: number;
  updatedAt: string;
  pinned: boolean;
  isSeed: boolean;
  notes: string;
}

export type HubFilter = 'all' | 'repository' | 'app' | 'pinned';

export type HubSort = 'pinned' | 'name' | 'updated';

export type HubViewMode = 'grid' | 'table';

export interface ProjectFormValues {
  name: string;
  repoUrl: string;
  appUrl: string;
  description: string;
  category: ProjectCategory;
  language: string;
  notes: string;
}

export interface GitHubApiRepo {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  default_branch?: string;
  stargazers_count?: number;
  updated_at?: string;
  private?: boolean;
  has_pages?: boolean;
}

export interface ChromeManifestConfig {
  extensionName: string;
  shortName: string;
  description: string;
  version: string;
  overrideNewTab: boolean;
  enableActionPopup: boolean;
}

export interface HubStats {
  total: number;
  publicRepos: number;
  withAppUrl: number;
  pinnedCount: number;
}
