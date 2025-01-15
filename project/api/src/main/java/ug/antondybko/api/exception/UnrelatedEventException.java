package ug.antondybko.api.exception;

import io.jsonwebtoken.JwtException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Exception thrown if event is not related to specific game
 */
@ResponseStatus(HttpStatus.BAD_REQUEST)
public class UnrelatedEventException extends JwtException {

    public UnrelatedEventException(Long id) {
        super("Event is not related to specific game with id " + id);
    }
}
