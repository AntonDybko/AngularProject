package ug.antondybko.api.service.auth;

import jakarta.mail.MessagingException;
import ug.antondybko.api.dto.request.SignInRequest;
import ug.antondybko.api.dto.request.SignUpRequest;
import ug.antondybko.api.dto.response.JwtAuthenticationResponse;
import ug.antondybko.api.dto.response.SignInResponse;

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
  String signUp(SignUpRequest request) throws MessagingException;

  /**
   * Signs in a user and return a JWT and a refresh token.
   *
   * @param request The request to process
   * @return Refreshed token and JWT
   */
  JwtAuthenticationResponse signIn(SignInRequest request);
}
