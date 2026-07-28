package com.tushar.portfolio.service.impl;

import com.tushar.portfolio.dto.ContactRequest;
import com.tushar.portfolio.dto.ContactResponse;
import com.tushar.portfolio.entity.ContactMessage;
import com.tushar.portfolio.entity.ContactStatus;
import com.tushar.portfolio.repository.ContactMessageRepository;
import com.tushar.portfolio.service.ContactService;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.MimeMessage;
import java.time.LocalDateTime;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContactServiceImpl implements ContactService {

  private static final Logger log = LoggerFactory.getLogger(ContactServiceImpl.class);

  private final ContactMessageRepository contactMessageRepository;
  private final JavaMailSender mailSender;

  @Value("${MAIL_USERNAME:}")
  private String mailUsername;

  @Value("${MAIL_PASSWORD:}")
  private String mailPassword;

  public ContactServiceImpl(ContactMessageRepository contactMessageRepository, JavaMailSender mailSender) {
    this.contactMessageRepository = contactMessageRepository;
    this.mailSender = mailSender;
  }

  @Override
  @Transactional
  public ContactResponse submitContact(ContactRequest request) {
    ContactMessage message = new ContactMessage();
    message.setName(request.name().trim());
    message.setEmail(request.email().trim());
    message.setSubject(request.subject().trim());
    message.setMessage(request.message());
    message.setCreatedAt(LocalDateTime.now());
    message.setStatus(ContactStatus.NEW);

    contactMessageRepository.save(message);

    boolean mailEnabled = mailUsername != null && !mailUsername.isBlank()
      && mailPassword != null && !mailPassword.isBlank();

    if (mailEnabled) {
      try {
        sendEmailNotification(request, message.getId());
      } catch (MailException ex) {
        log.warn("Contact message saved but email notification failed for id={}", message.getId(), ex);
      }
    } else {
      log.info("Email notification skipped because mail credentials are not configured.");
    }

    return new ContactResponse(true, "Message sent successfully.");
  }

  private void sendEmailNotification(ContactRequest request, Long id) throws MailException {
    MimeMessage mimeMessage = mailSender.createMimeMessage();
    try {
      MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, false);
      helper.setTo(mailUsername);
      helper.setSubject("Portfolio Contact: " + request.subject());
      helper.setText(
        "Name: " + request.name() + "\n"
          + "Email: " + request.email() + "\n"
          + "Subject: " + request.subject() + "\n\n"
          + "Message:\n" + request.message() + "\n\n"
          + "Saved message id: " + id,
        false
      );
      mailSender.send(mimeMessage);
    } catch (Exception ex) {
      throw new MailSendException("Failed to send contact email", ex);
    }
  }
}
