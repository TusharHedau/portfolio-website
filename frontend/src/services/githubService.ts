import axios from 'axios';
import type { GitHubProfile, GitHubRepository } from '../types/portfolio';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
});

export const githubService = {
  getProfile: async (username: string): Promise<GitHubProfile> => {
    const response = await api.get<GitHubProfile>(`/github/profile/${username}`);
    return response.data;
  },

  getRepositories: async (username: string): Promise<GitHubRepository[]> => {
    const response = await api.get<GitHubRepository[]>(`/github/repos/${username}`);
    return response.data;
  },
};
