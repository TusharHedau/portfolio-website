package com.tushar.portfolio.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record GitHubProfileResponse(
  String username,

  @JsonProperty("login")
  String name,

  @JsonProperty("avatar_url")
  String avatarUrl,

  @JsonProperty("html_url")
  String profileUrl,

  String bio,

  String location,

  @JsonProperty("public_repos")
  int publicRepos,

  int followers,

  int following
) {
}
