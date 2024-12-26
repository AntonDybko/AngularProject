package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.entity.User;
import org.springframework.security.core.userdetails.UserDetails;

/**
 * Service for interacting with {@link JwtServiceImpl} for generating and validating JWT tokens.
 */
public interface JwtService {

  /**
   * Adds a token to the blacklist.
   *
   * @param token The token to process
   * @return A message that the token has been blacklisted
   */
  String blacklistToken(String token);

  /**
   * Checks if token is present in the cache.
   *
   * @param token The token to process if its present in the cache
   * @return True if the token is present in the cache, otherwise false
   */
  boolean isTokenBlacklisted(String token);

  /**
   * Generates a JWT token for the user based on the user data.
   *
   * @param userDetails The user details to assign the token
   * @return The JWT token object generated for specific user
   */
  String generateToken(User userDetails);

  /**
   * Checks if token is valid.
   *
   * @param token       The token to process
   * @param userDetails The user details to process
   * @return True if the token is valid, otherwise false
   */
  boolean isTokenValid(String token, UserDetails userDetails);

  /**
   * Extracts the username embedded within a JWT token.
   *
   * @param token The token to extract username
   * @return The username extracted from the token.
   */
  String extractUserName(String token);
}
