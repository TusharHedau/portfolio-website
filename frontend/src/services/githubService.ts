import { apiClient } from './apiClient';
import type { GitHubProfile, GitHubRepository } from '../types/portfolio';

export const githubService = {
  getProfile: async (username: string): Promise<GitHubProfile> => {
    const response = await apiClient.get<GitHubProfile>(`/github/profile/${username}`);
    return response.data;
  },

  getRepositories: async (username: string): Promise<GitHubRepository[]> => {
    const response = await apiClient.get<GitHubRepository[]>(`/github/repos/${username}`);
    return response.data;
  },
};

