package com.tushar.portfolio.controller;

import com.tushar.portfolio.dto.GitHubProfileResponse;
import com.tushar.portfolio.dto.GitHubRepositoryResponse;
import com.tushar.portfolio.service.GitHubService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/github")
@Tag(name = "GitHub", description = "GitHub developer activity API")
public class GitHubController {

  private final GitHubService gitHubService;

  public GitHubController(GitHubService gitHubService) {
    this.gitHubService = gitHubService;
  }

  @GetMapping("/profile/{username}")
  @Operation(summary = "Get GitHub profile summary")
  public ResponseEntity<GitHubProfileResponse> getProfile(@PathVariable String username) {
    GitHubProfileResponse profile = gitHubService.getProfile(username);
    return ResponseEntity.ok(profile);
  }

  @GetMapping("/repos/{username}")
  @Operation(summary = "Get public repositories")
  public ResponseEntity<List<GitHubRepositoryResponse>> getRepos(@PathVariable String username) {
    List<GitHubRepositoryResponse> repos = gitHubService.getRepositories(username);
    return ResponseEntity.ok(repos);
  }
}
