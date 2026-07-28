package com.tushar.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
  @NotBlank(message = "Name is required")
  @Size(min = 2, max = 100, message = "Name must contain at least 2 characters.")
  String name,

  @NotBlank(message = "Email is required.")
  @Email(message = "Enter a valid email address.")
  @Size(max = 150, message = "Email must be at most 150 characters.")
  String email,

  @NotBlank(message = "Subject is required.")
  @Size(min = 3, max = 150, message = "Subject must contain at least 3 characters.")
  String subject,

  @NotBlank(message = "Message is required.")
  @Size(min = 10, max = 2000, message = "Message must contain at least 10 characters.")
  String message
) {
}
