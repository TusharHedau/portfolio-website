export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface GitHubProfile {
  username: string;
  name: string;
  avatarUrl: string;
  profileUrl: string;
  bio: string;
  location: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string;
  repositoryUrl: string;
  homepageUrl: string;
  language: string;
  stars: number;
  forks: number;
  topics: string;
  updatedAt: string;
}
