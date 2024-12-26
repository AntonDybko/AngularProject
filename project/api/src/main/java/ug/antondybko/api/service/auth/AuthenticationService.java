package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.dto.request.PatientRegistrationRequest;
import com.ventionteams.medfast.dto.request.SignInRequest;
import com.ventionteams.medfast.dto.response.SignInResponse;
import com.ventionteams.medfast.dto.response.userinfo.ContactInfoResponse;
import com.ventionteams.medfast.entity.User;
import jakarta.mail.MessagingException;

/**
 * Service for interacting with {@link AuthenticationServiceImpl} for signing up and signing in
 * users. It can also send a verification email to the user.
 */
public interface AuthenticationService {

  /**
   * Sign up a user and send a verification email to the user's email.
   *
   * @param request The request containing user details for registration
   * @return A message with the information about sign up
   * @throws MessagingException If an error occurs while sending the verification email
   */
  String signUp(PatientRegistrationRequest request) throws MessagingException;

  /**
   * Changes user email, disables user and sends a verification email to the new email.
   *
   * @param user  The user to process
   * @param email The email to process
   * @param jwt   The jwt to verify identity
   * @return Response object containing the information about updated information for given user
   * @throws MessagingException If an error occurs while sending the verification email.
   */
  ContactInfoResponse changeUserEmail(User user, String email, String jwt)
      throws MessagingException;

  /**
   * Sends a verification email to the user's email.
   *
   * @param email The email to sends the verification
   * @throws MessagingException If an error occurs while sending the verification email.
   */
  void sendVerificationEmail(String email) throws MessagingException;

  /**
   * Signs in a user and return a JWT and a refresh token.
   *
   * @param request The request to process
   * @return Refreshed token and JWT
   */
  SignInResponse signIn(SignInRequest request);
}
