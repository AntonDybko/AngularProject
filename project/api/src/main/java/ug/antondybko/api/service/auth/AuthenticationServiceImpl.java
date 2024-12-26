package ug.antondybko.api.service.auth;

import com.ventionteams.medfast.config.properties.MessagesConfig;
import com.ventionteams.medfast.config.properties.TokenConfig;
import com.ventionteams.medfast.dto.request.PatientRegistrationRequest;
import com.ventionteams.medfast.dto.request.SignInRequest;
import com.ventionteams.medfast.dto.response.SignInResponse;
import com.ventionteams.medfast.dto.response.userinfo.ContactInfoResponse;
import com.ventionteams.medfast.entity.User;
import com.ventionteams.medfast.enums.UserStatus;
import com.ventionteams.medfast.exception.auth.AccountDeactivatedException;
import com.ventionteams.medfast.exception.auth.UserAlreadyExistsException;
import com.ventionteams.medfast.exception.auth.UserIsAlreadyVerifiedException;
import com.ventionteams.medfast.repository.RefreshTokenRepository;
import com.ventionteams.medfast.repository.UserRepository;
import com.ventionteams.medfast.service.UserService;
import jakarta.mail.MessagingException;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Authentication service is responsible for signing up and signing in users. It can also send a
 * verification email to the user.
 */
@Log4j2
@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

  private final UserService userService;
  private final EmailVerificationServiceImpl emailVerificationServiceImpl;
  private final JwtService jwtService;
  private final PasswordEncoder passwordEncoder;
  private final RefreshTokenService refreshTokenService;
  private final RefreshTokenRepository refreshTokenRepository;
  private final AuthenticationManager authenticationManager;
  private final VerificationTokenService verificationTokenService;
  private final TokenConfig tokenConfig;
  private final UserRepository userRepository;
  private final MessagesConfig config;

  @Override
  @Transactional(rollbackFor = {MessagingException.class})
  public String signUp(PatientRegistrationRequest request) throws MessagingException {
    request.setPassword(passwordEncoder.encode(request.getPassword()));
    User user = userService.create(request);
    log.info("Accepted sign up request for user with email {}", user.getEmail());
    sendVerificationEmail(user.getEmail());
    return config.signup();
  }

  @Override
  @Transactional(rollbackFor = {MessagingException.class, IOException.class})
  public ContactInfoResponse changeUserEmail(User user, String email, String jwt)
      throws MessagingException {
    if (userRepository.existsByEmail(email)) {
      throw new UserAlreadyExistsException(email);
    }
    jwtService.blacklistToken(jwt);
    refreshTokenRepository.deleteByUser(user);
    user.setEmail(email);
    log.info("Attempt to update email for the user with id {}", user.getId());
    user.setEnabled(false);
    userService.save(user);
    emailVerificationServiceImpl.sendUserVerificationEmail(user);
    return userService.getContactInfo(user);
  }

  @Override
  public void sendVerificationEmail(String email) throws MessagingException {
    User user = userService.findByEmail(email);
    if (user.isEnabled()) {
      throw new UserIsAlreadyVerifiedException(email);
    }
    verificationTokenService.addVerificationTokenForUser(user.getEmail());
    emailVerificationServiceImpl.sendUserVerificationEmail(user);
  }

  @Override
  public SignInResponse signIn(SignInRequest request) {
    authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(),
        request.getPassword()));
    User userDetails = (User) userService
        .getUserDetailsService()
        .loadUserByUsername(request.getEmail());

    if (userDetails.getUserStatus().equals(UserStatus.DEACTIVATED)
        || userDetails.getUserStatus().equals(UserStatus.DELETED)) {
      throw new AccountDeactivatedException();
    }
    log.info("Accepted sign in request for user with email {}", request.getEmail());
    return SignInResponse.builder()
            .accessToken(jwtService.generateToken(userDetails))
            .refreshToken((refreshTokenService.generateToken(userDetails)).getToken())
            .expiresIn(tokenConfig.timeout().access())
            .refreshExpiresIn(tokenConfig.timeout().refresh())
            .role(userDetails.getRole())
            .checkboxTermsAndConditions(userDetails.isCheckboxTermsAndConditions())
            .build();
  }
}
