package com.tushar.portfolio.controller;

import com.tushar.portfolio.dto.ContactRequest;
import com.tushar.portfolio.dto.ContactResponse;
import com.tushar.portfolio.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contact")
@Tag(name = "Contact", description = "Portfolio contact form API")
public class ContactController {

  private final ContactService contactService;

  public ContactController(ContactService contactService) {
    this.contactService = contactService;
  }

  @PostMapping
  @Operation(summary = "Submit contact message")
  @ResponseStatus(HttpStatus.CREATED)
  public ResponseEntity<ContactResponse> submitContact(@Valid @RequestBody ContactRequest request) {
    ContactResponse response = contactService.submitContact(request);
    return ResponseEntity.status(HttpStatus.CREATED).body(response);
  }
}
