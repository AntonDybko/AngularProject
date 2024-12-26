package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.entity.VerificationToken;

/**
 * Service for interacting with {@link VerificationTokenServiceImpl} for the user verification token
 * entity.
 */
public interface VerificationTokenService {

  /**
   * Adds a verification token for the user with the given email.
   *
   * @param email The email to process
   */
  void addVerificationTokenForUser(String email);

  /**
   * Verifies the user with the given email and verification token.
   *
   * @param email             The email to process
   * @param verificationToken The token to check
   */
  void verify(String email, String verificationToken);

  /**
   * Retrieves for the verification token by email.
   *
   * @param email The email to process
   * @return The verification token for the specific email
   */
  VerificationToken getVerificationTokenByUserEmail(String email);
}
