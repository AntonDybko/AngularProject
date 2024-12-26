package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.config.properties.SpringConfig;
import com.ventionteams.medfast.constant.EmailVerificationConstants;
import com.ventionteams.medfast.entity.User;
import com.ventionteams.medfast.service.EmailService;
import com.ventionteams.medfast.service.UrlService;
import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

/**
 * Email verification service is focused on sending verification emails.
 */
@Log4j2
@Service
@RequiredArgsConstructor
public class EmailVerificationServiceImpl {

  private final TemplateEngine templateEngine;
  private final UrlService verificationUrlService;
  private final EmailService emailService;
  private final SpringConfig springConfig;

  /**
   * Send a verification email to the user with a verification link.
   *
   * @param user The user to process
   * @throws MessagingException If an error occurs while sending the verification email.
   */
  public void sendUserVerificationEmail(User user) throws MessagingException {
    Context context = new Context();
    context.setVariable("userName", user.getPerson().getName());
    context.setVariable("verificationLink",
        verificationUrlService.generateVerificationUrl(user.getEmail()));
    context.setVariable("supportMailbox", springConfig.mail().username());
    String content = templateEngine.process(EmailVerificationConstants.VERIFICATION_EMAIL_TEMPLATE,
        context);
    emailService.sendEmailWithRetries(springConfig.mail().maxRetries(),
        EmailVerificationConstants.VERIFICATION_EMAIL_SUBJECT, user.getEmail(), content);
  }
}
