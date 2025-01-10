package ug.antondybko.api.service.auth;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ug.antondybko.api.config.properties.TokenConfig;
import ug.antondybko.api.dto.request.RefreshTokenRequest;
import ug.antondybko.api.dto.response.JwtAuthenticationResponse;
import ug.antondybko.api.entity.RefreshToken;
import ug.antondybko.api.exception.auth.RefreshTokenNotFound;
import ug.antondybko.api.exception.auth.TokenExpiredException;
import ug.antondybko.api.repository.RefreshTokenRepository;
import ug.antondybko.api.repository.UserRepository;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Service responsible for handling refresh token operations.
 */
@Log4j2
@Service
@RequiredArgsConstructor
public class RefreshTokenServiceImpl implements RefreshTokenService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtService jwtService;
    private final TokenConfig tokenConfig;

    @Override
    @Transactional
    public RefreshToken generateToken(UserDetails userDetails) {
        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setUser(userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found")));
        refreshToken.setToken(UUID.randomUUID().toString());
        refreshToken = refreshTokenRepository.save(refreshToken);
        return refreshToken;
    }

    @Override
    public JwtAuthenticationResponse refreshToken(RefreshTokenRequest request) {
        String requestRefreshToken = request.getRefreshToken();
        RefreshToken refreshToken = refreshTokenRepository.findByToken(requestRefreshToken)
                .orElseThrow(RefreshTokenNotFound::new);

        verifyExpiration(refreshToken);
        log.info("Accepted refresh token request.");
        return new JwtAuthenticationResponse(jwtService.generateToken(refreshToken.getUser()),
                requestRefreshToken, tokenConfig.timeout().access(), Duration.between(LocalDateTime.now(),
                refreshToken.getCreatedDate().plusSeconds(tokenConfig.timeout().refresh())).getSeconds());
    }

    /**
     * Verifies expiration provided token.
     *
     * @param token The token to process
     */
    private void verifyExpiration(RefreshToken token) {
        long actualValidityPeriod = Duration.between(token.getCreatedDate(), LocalDateTime.now())
                .getSeconds();
        if (actualValidityPeriod > tokenConfig.timeout().refresh()) {
            refreshTokenRepository.delete(token);
            throw new TokenExpiredException(token.getToken());
        }
    }
}
