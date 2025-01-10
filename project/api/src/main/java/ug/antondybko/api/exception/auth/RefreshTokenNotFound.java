package ug.antondybko.api.exception.auth;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Exception thrown when the refresh token not found for user.
 */
@ResponseStatus(HttpStatus.UNAUTHORIZED)
public class RefreshTokenNotFound extends RuntimeException {
    public RefreshTokenNotFound() {
        super("Refresh token is not found");
    }
}
