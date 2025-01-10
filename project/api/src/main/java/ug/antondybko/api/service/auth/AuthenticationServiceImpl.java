package ug.antondybko.api.service.auth;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ug.antondybko.api.config.properties.MessagesConfig;
import ug.antondybko.api.config.properties.TokenConfig;
import ug.antondybko.api.dto.request.SignInRequest;
import ug.antondybko.api.dto.request.SignUpRequest;
import ug.antondybko.api.dto.response.JwtAuthenticationResponse;
import ug.antondybko.api.dto.response.SignInResponse;
import ug.antondybko.api.entity.User;
import ug.antondybko.api.service.UserService;

/**
 * Authentication service is responsible for signing up and signing in users. It can also send a
 * verification email to the user.
 */
@Log4j2
@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

  private final UserService userService;
  private final JwtService jwtService;
  private final PasswordEncoder passwordEncoder;
  private final RefreshTokenService refreshTokenService;
  private final AuthenticationManager authenticationManager;
  private final TokenConfig tokenConfig;
  private final MessagesConfig config;

  @Override
  @Transactional(rollbackFor = {MessagingException.class})
  public String signUp(SignUpRequest request) throws MessagingException {
    request.setPassword(passwordEncoder.encode(request.getPassword()));
    User user = userService.create(request);
    log.info("Accepted sign up request for user with email {}", user.getEmail());
    return config.signup();
  }

  @Override
  public JwtAuthenticationResponse signIn(SignInRequest request) {
    authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(),
        request.getPassword()));
    User userDetails = (User) userService
        .getUserDetailsService()
        .loadUserByUsername(request.getEmail());

    log.info("Accepted sign in request for user with email {}", request.getEmail());
    return JwtAuthenticationResponse.builder()
        .accessToken(jwtService.generateToken(userDetails))
        .refreshToken((refreshTokenService.generateToken(userDetails)).getToken())
        .expiresIn(tokenConfig.timeout().access())
        .refreshExpiresIn(tokenConfig.timeout().refresh())
        .build();
  }
}
