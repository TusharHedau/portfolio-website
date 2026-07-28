package com.tushar.portfolio.dto;

public record GitHubRepositoryResponse(
  long id,
  String name,
  String description,
  String repositoryUrl,
  String homepageUrl,
  String language,
  int stars,
  int forks,
  String topics,
  String updatedAt,
  boolean fork,
  boolean archived
) {
}
