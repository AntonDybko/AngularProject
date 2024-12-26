package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.config.properties.TokenConfig;
import com.ventionteams.medfast.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import java.time.Instant;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
import javax.crypto.SecretKey;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.CachePut;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

/**
 * JWT service responsible for generating and validating JWT tokens.
 */
@Service
@RequiredArgsConstructor
public class JwtServiceImpl implements JwtService {

  private final TokenConfig tokenConfig;
  private final CacheManager cacheManager;

  @Override
  @CachePut(value = "blacklistedTokens", key = "#token", unless = "#result == null")
  public String blacklistToken(String token) {
    return token;
  }

  @Override
  public boolean isTokenBlacklisted(String token) {
    Cache cache = cacheManager.getCache("blacklistedTokens");
    return cache != null && cache.get(token) != null;
  }

  @Override
  public String generateToken(User userDetails) {
    Map<String, Object> claims = new HashMap<>();
    claims.put("id", userDetails.getId());
    claims.put("email", userDetails.getEmail());
    claims.put("role", userDetails.getRole());
    return generateToken(claims, userDetails);
  }

  /**
   * Generates a token based on user details and additional claims.
   *
   * @param extraClaims The map containing additional claims to include in the token.
   * @param userDetails the user details to process
   * @return The generated token as a String
   */
  private String generateToken(Map<String, Object> extraClaims, UserDetails userDetails) {
    return Jwts.builder()
        .claims(extraClaims)
        .subject(userDetails.getUsername())
        .issuedAt(Date.from(Instant.now()))
        .expiration(Date.from(Instant.now().plusSeconds(tokenConfig.timeout().access())))
        .signWith(getSigningKey())
        .compact();
  }

  @Override
  public boolean isTokenValid(String token, UserDetails userDetails) {
    final String userName = extractUserName(token);
    if (isTokenExpired(token)) {
      throw new ExpiredJwtException(null, null, "JWT token has expired for user with credential "
          + userDetails.getUsername());
    }
    return (userName.equals(userDetails.getUsername()));
  }

  @Override
  public String extractUserName(String token) {
    return extractClaim(token, Claims::getSubject);
  }

  /**
   * Extracts a specific claim from a JWT token using a claims resolver function.
   *
   * @param token           The token to process
   * @param claimsResolvers The function to resolve and extract the desired claim from the token's
   *                        payload
   * @param <T>             The type of claim to extract
   * @return The extracted claim of the type
   */
  private <T> T extractClaim(String token, Function<Claims, T> claimsResolvers) {
    final Claims claims = extractAllClaims(token);
    return claimsResolvers.apply(claims);
  }

  /**
   * Checks if the token is expired.
   *
   * @param token The token to process is expired
   * @return True if the token is expired, otherwise false
   */
  private boolean isTokenExpired(String token) {
    return extractExpiration(token).before(new Date());
  }

  /**
   * Extract expiration date from a token.
   *
   * @param token The token to process
   * @return The expiration date of the token
   */
  private Date extractExpiration(String token) {
    return extractClaim(token, Claims::getExpiration);
  }

  /**
   * Extracts all claims from a JWT token.
   *
   * @param token The token to process
   * @return The claim object containing all the claims in the token
   */
  private Claims extractAllClaims(String token) {
    try {
      return Jwts.parser()
          .verifyWith(getSigningKey())
          .build()
          .parseSignedClaims(token)
          .getPayload();
    } catch (ExpiredJwtException e) {
      return e.getClaims();
    }
  }

  /**
   * Retrieves the signing key used for token signing and verification.
   *
   * @return Retrieved object from the configured signing key
   */
  private SecretKey getSigningKey() {
    byte[] keyBytes = Decoders.BASE64.decode(tokenConfig.signing().key());
    return Keys.hmacShaKeyFor(keyBytes);
  }
}
