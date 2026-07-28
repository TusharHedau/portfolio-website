package com.tushar.portfolio.service;

import com.tushar.portfolio.dto.GitHubProfileResponse;
import com.tushar.portfolio.dto.GitHubRepositoryResponse;
import java.util.List;

public interface GitHubService {
  GitHubProfileResponse getProfile(String username);

  List<GitHubRepositoryResponse> getRepositories(String username);
}
