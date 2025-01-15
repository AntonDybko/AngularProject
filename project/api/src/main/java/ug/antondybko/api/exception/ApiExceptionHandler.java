package ug.antondybko.api.exception;

import jakarta.validation.ConstraintViolationException;
import lombok.extern.log4j.Log4j2;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.CredentialsExpiredException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import ug.antondybko.api.dto.response.StandardizedResponse;
import ug.antondybko.api.exception.auth.RefreshTokenNotFound;
import ug.antondybko.api.exception.auth.TokenExpiredException;
import ug.antondybko.api.exception.auth.UserAlreadyExistsException;
import ug.antondybko.api.exception.auth.password.InvalidCurrentPasswordException;
import ug.antondybko.api.exception.auth.password.PasswordDoesNotMeetRepetitionConstraint;
import ug.antondybko.api.utils.ContextUtils;

import java.io.IOException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Global exception handler.
 */
@Log4j2
@RestControllerAdvice
public class ApiExceptionHandler {

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    protected StandardizedResponse<Map<String, String>> handleValidationExceptions(
            MethodArgumentNotValidException ex, HandlerMethod handlerMethod) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach((error) -> {
            String fieldName = error.getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });

        String controllerName = handlerMethod.getMethod().getDeclaringClass()
                .toString().substring(6);
        String methodName = handlerMethod.getMethod().getName();
        log.error("{} occurred in controller {} in method {}(), details: {}",
                ex.getClass().getName(), controllerName, methodName, ex.getMessage());

        return StandardizedResponse.error(
                errors,
                HttpStatus.BAD_REQUEST.value(),
                "Validation failed",
                ex.getClass().getName(),
                "It seems like some of the information you provided is not valid. "
                        + "Please check the details you've entered and try again. If you're unsure "
                        + "what's wrong, make sure all required fields are filled out correctly."
        );
    }

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(ConstraintViolationException.class)
    protected StandardizedResponse<Map<String, String>> handleConstraintViolation(
            ConstraintViolationException ex, HandlerMethod handlerMethod) {
        Map<String, String> errors = new HashMap<>();
        ex.getConstraintViolations().forEach((error) -> {
            String propertyPath = error.getPropertyPath().toString();
            String fieldName = propertyPath.substring(propertyPath.lastIndexOf('.') + 1);
            String errorMessage = error.getMessage();
            errors.put(fieldName, errorMessage);
        });

        String controllerName = handlerMethod.getMethod().getDeclaringClass()
                .toString().substring(6);
        String methodName = handlerMethod.getMethod().getName();
        log.error("{} occurred in controller {} in method {}(), details: {}",
                ex.getClass().getName(), controllerName, methodName, ex.getMessage());

        return StandardizedResponse.error(
                errors,
                HttpStatus.BAD_REQUEST.value(),
                "Validation failed",
                ex.getClass().getName(),
                "It looks like some of the information you provided "
                        + "doesn't meet our requirements. Please review your input and ensure "
                        + "it follows the necessary guidelines. If you're unsure "
                        + "what needs to be fixed, double-check for any missing or incorrect details."
        );
    }

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    protected StandardizedResponse<?> handleTypeMismatchException(
            MethodArgumentTypeMismatchException ex, HandlerMethod handlerMethod) {
        StandardizedResponse<?> response;

        String controllerName = handlerMethod.getMethod().getDeclaringClass()
                .toString().substring(6);
        String methodName = handlerMethod.getMethod().getName();
        log.error("{} occurred in controller {} in method {}(), details: {}",
                ex.getClass().getName(), controllerName, methodName, ex.getMessage());

        if (ex.getRequiredType() != null && ex.getRequiredType().isEnum()) {
            String validValues = String.join(", ", getEnumValues(ex.getRequiredType()));
            response = StandardizedResponse.error(
                    HttpStatus.BAD_REQUEST.value(),
                    "Invalid '" + ex.getName() + "' parameter value",
                    ex.getClass().getName(),
                    String.format("It seems like the information you provided doesn't match "
                            + "the expected format. Expected one of: %s", validValues)
            );
        } else {
            response = StandardizedResponse.error(
                    HttpStatus.BAD_REQUEST.value(),
                    "Invalid parameter",
                    ex.getClass().getName(),
                    "It seems like the information you provided doesn't match the expected format. "
                            + "Invalid value provided for parameter '" + ex.getName() + "'"
            );
        }

        return response;
    }

    @ResponseStatus(HttpStatus.SERVICE_UNAVAILABLE)
    @ExceptionHandler({InterruptedException.class})
    protected StandardizedResponse<?> handleAsyncExceptions(
            InterruptedException ex, HandlerMethod handlerMethod) {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.SERVICE_UNAVAILABLE,
                "Something went wrong while processing your request, "
                        + "and the operation was unexpectedly interrupted. Please try again. "
                        + "If the problem continues, feel free to reach out to our support team for help."
        );
    }

    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ExceptionHandler({
            UsernameNotFoundException.class,
            EntityNotFoundException.class
    })
    protected StandardizedResponse<?> handleNotFoundException(
            RuntimeException ex, HandlerMethod handlerMethod) {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.NOT_FOUND,
                "The requested resource could not be found. Please verify your request and try again."
        );
    }

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler({
            InvalidCurrentPasswordException.class,
            PasswordDoesNotMeetRepetitionConstraint.class,
            IllegalArgumentException.class,
            MissingServletRequestParameterException.class,
            TokenExpiredException.class,
            MaxUploadSizeExceededException.class,
            HttpMessageNotReadableException.class,
            DataIntegrityViolationException.class,
            UnrelatedEventException.class
    })
    protected StandardizedResponse<?> handleBadRequestException(
            RuntimeException ex, HandlerMethod handlerMethod) {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.BAD_REQUEST,
                "Your request could not be processed due to invalid input. "
                        + "Please verify the information and try again."
        );
    }

    @ResponseStatus(HttpStatus.CONFLICT)
    @ExceptionHandler({
            UserAlreadyExistsException.class,
    })
    protected StandardizedResponse<?> handleConflictException(
            RuntimeException ex, HandlerMethod handlerMethod) {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.CONFLICT,
                "It seems there is a conflict with the provided information. "
                        + "Please verify the details and try again."
        );
    }

    @ResponseStatus(HttpStatus.UNAUTHORIZED)
    @ExceptionHandler({
            BadCredentialsException.class,
            RefreshTokenNotFound.class
    })
    protected StandardizedResponse<?> handleBadCredentialsException(
            RuntimeException ex, HandlerMethod handlerMethod) {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.UNAUTHORIZED,
                "Incorrect email or password. Please double-check your credentials and try again."
        );
    }

    @ResponseStatus(HttpStatus.UNAUTHORIZED)
    @ExceptionHandler({
            DisabledException.class,
            CredentialsExpiredException.class
    })
    protected StandardizedResponse<?> handleDisabledException(
            RuntimeException ex, HandlerMethod handlerMethod) {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.UNAUTHORIZED,
                "Your account is currently disabled or expired. Please check your email."
        );
    }

    @ResponseStatus(HttpStatus.FORBIDDEN)
    @ExceptionHandler({
            AccessDeniedException.class,
    })
    protected StandardizedResponse<?> handleAccessDeniedException(
            RuntimeException ex, HandlerMethod handlerMethod) throws IOException {

        return handleException(
                ex,
                handlerMethod,
                HttpStatus.FORBIDDEN,
                "The specified user does not match the required role for this operation. "
                        + "Please verify the email and its associated role or contact support for assistance."
        );
    }

    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    @ExceptionHandler({Exception.class})
    protected StandardizedResponse<?> handleInternalServerError(
            Exception ex) {

        return handleException(
                ex,
                HttpStatus.INTERNAL_SERVER_ERROR,
                "Something went wrong on our end. We're working to fix the issue. "
                        + "Please try again later, and if the problem persists, contact support for help."
        );
    }

    private List<String> getEnumValues(Class<?> enumType) {
        return Arrays.stream(enumType.getEnumConstants())
                .map(Object::toString)
                .toList();
    }

    private StandardizedResponse<?> handleException(
            Exception ex,
            HandlerMethod handlerMethod,
            HttpStatus status,
            String errorMessage) {

        String controllerName = handlerMethod.getMethod().getDeclaringClass()
                .toString().substring(6);
        String methodName = handlerMethod.getMethod().getName();

        log.error("{} occurred in controller {} in method {}() "
                        + "for the user with credential {}, details: {}",
                ex.getClass().getName(), controllerName, methodName,
                ContextUtils.getEmailFromContext(), ex.getMessage());

        return StandardizedResponse.error(
                status.value(),
                null,
                ex.getClass().getName(),
                errorMessage
        );
    }

    private StandardizedResponse<?> handleException(
            Exception ex,
            HttpStatus status,
            String errorMessage) {

        log.error("{} occurred for the user with credential {}, details: {}",
                ex.getClass().getName(),
                ContextUtils.getEmailFromContext(), ex.getMessage());

        return StandardizedResponse.error(
                status.value(),
                null,
                ex.getClass().getName(),
                errorMessage
        );
    }
}
