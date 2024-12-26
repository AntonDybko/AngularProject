package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.dto.request.RefreshTokenRequest;
import com.ventionteams.medfast.dto.response.JwtAuthenticationResponse;
import com.ventionteams.medfast.entity.RefreshToken;
import org.springframework.security.core.userdetails.UserDetails;

/**
 * Service for interacting with {@link RefreshTokenServiceImpl} for handling refresh token
 * operations.
 */
public interface RefreshTokenService {

  /**
   * Generate a refresh token for the user.
   *
   * @param userDetails The user details to process for generating the refresh token
   * @return The generated refresh token
   */
  RefreshToken generateToken(UserDetails userDetails);

  /**
   * Refresh the access token using the refresh token.
   *
   * @param request The request to process for generating a new access token
   * @return A response containing the refreshed access token
   */
  JwtAuthenticationResponse refreshToken(RefreshTokenRequest request);

}
