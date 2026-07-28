package com.tushar.portfolio.service;

import com.tushar.portfolio.dto.ContactRequest;
import com.tushar.portfolio.dto.ContactResponse;

public interface ContactService {
  ContactResponse submitContact(ContactRequest request);
}
