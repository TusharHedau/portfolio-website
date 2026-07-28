package com.tushar.portfolio.service.impl;

import com.tushar.portfolio.dto.GitHubProfileResponse;
import com.tushar.portfolio.dto.GitHubRepositoryRawResponse;
import com.tushar.portfolio.dto.GitHubRepositoryResponse;
import com.tushar.portfolio.exception.GitHubApiException;
import java.util.Arrays;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

@Service
public class GitHubServiceImpl implements com.tushar.portfolio.service.GitHubService {

  private static final Logger log = LoggerFactory.getLogger(GitHubServiceImpl.class);
  private static final String GITHUB_API = "https://api.github.com";
  private static final int REPOSITORY_LIMIT = 6;

  private final RestClient restClient;

  public GitHubServiceImpl(@Value("${GITHUB_TOKEN:}") String githubToken) {
    RestClient.Builder builder = RestClient.builder()
      .baseUrl(GITHUB_API)
      .defaultHeader(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
      .defaultHeader(HttpHeaders.USER_AGENT, "Portfolio-Backend");

    if (githubToken != null && !githubToken.isBlank()) {
      builder.defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + githubToken);
    }

    this.restClient = builder.build();
  }

  @Override
  @Cacheable(value = "githubProfile", key = "#username")
  public GitHubProfileResponse getProfile(String username) {
    try {
      return restClient.get()
        .uri("/users/{username}", username)
        .retrieve()
        .body(GitHubProfileResponse.class);
    } catch (RestClientResponseException ex) {
      if (ex.getStatusCode().is4xxClientError()) {
        log.warn("GitHub profile not found for user={}, status={}", username, ex.getStatusCode());
        throw new GitHubApiException("GitHub profile not found.");
      }
      log.error("GitHub API error for profile, user={}, status={}", username, ex.getStatusCode());
      throw new GitHubApiException("GitHub API is temporarily unavailable.");
    } catch (Exception ex) {
      log.error("Failed to fetch GitHub profile for user={}", username, ex);
      throw new GitHubApiException("Unable to load GitHub profile right now.");
    }
  }

  @Override
  @Cacheable(value = "githubRepos", key = "#username")
  public List<GitHubRepositoryResponse> getRepositories(String username) {
    try {
      GitHubRepositoryRawResponse[] rawRepos = restClient.get()
        .uri(uriBuilder -> uriBuilder.path("/users/{username}/repos")
          .queryParam("sort", "updated")
          .queryParam("per_page", 100)
          .build(username))
        .retrieve()
        .body(GitHubRepositoryRawResponse[].class);

      if (rawRepos == null || rawRepos.length == 0) {
        return List.of();
      }

      return Arrays.stream(rawRepos)
        .filter(repo -> !repo.archived() && !repo.fork())
        .sorted((a, b) -> b.updated_at().compareTo(a.updated_at()))
        .limit(REPOSITORY_LIMIT)
        .map(repo -> new GitHubRepositoryResponse(
          repo.id(),
          repo.name(),
          repo.description(),
          repo.html_url(),
          repo.homepage() != null ? repo.homepage() : repo.html_url(),
          repo.language(),
          repo.stargazers_count(),
          repo.forks_count(),
          String.join(", ", repo.topics()),
          repo.updated_at(),
          repo.fork(),
          repo.archived()
        ))
        .toList();
    } catch (RestClientResponseException ex) {
      if (ex.getStatusCode().is4xxClientError()) {
        log.warn("GitHub repos not found for user={}, status={}", username, ex.getStatusCode());
        throw new GitHubApiException("GitHub repositories not found.");
      }
      log.error("GitHub API error for repos, user={}, status={}", username, ex.getStatusCode());
      throw new GitHubApiException("GitHub API is temporarily unavailable.");
    } catch (Exception ex) {
      log.error("Failed to fetch GitHub repositories for user={}", username, ex);
      throw new GitHubApiException("Unable to load GitHub repositories right now.");
    }
  }
}
