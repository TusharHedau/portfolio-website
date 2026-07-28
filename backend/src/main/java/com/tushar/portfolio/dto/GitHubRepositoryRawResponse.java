package com.tushar.portfolio.dto;

import java.util.List;

public record GitHubRepositoryRawResponse(
  long id,
  String name,
  String description,
  String html_url,
  String homepage,
  String language,
  int stargazers_count,
  int forks_count,
  List<String> topics,
  String updated_at,
  boolean fork,
  boolean archived
) {
}
