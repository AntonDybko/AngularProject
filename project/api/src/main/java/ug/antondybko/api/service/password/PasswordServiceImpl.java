package ug.antondybko.api.service.password;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import ug.antondybko.api.dto.request.ChangePasswordRequest;
import ug.antondybko.api.entity.User;
import ug.antondybko.api.exception.auth.password.InvalidCurrentPasswordException;
import ug.antondybko.api.exception.auth.password.PasswordDoesNotMeetRepetitionConstraint;
import ug.antondybko.api.service.UserService;

/**
 * Service responsible for handling reset password operations.
 */
@Service
@RequiredArgsConstructor
public class PasswordServiceImpl implements PasswordService {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void changePassword(User user, ChangePasswordRequest changePasswordRequest) {
        checksForChangePassword(user, changePasswordRequest);
        userService.changePassword(user, passwordEncoder.encode(changePasswordRequest.getNewPassword()));
    }

    /**
     * Checks the conditions for changing the password.
     *
     * @param user                  The user to process
     * @param changePasswordRequest The request containing the current and new password
     */
    private void checksForChangePassword(User user, ChangePasswordRequest changePasswordRequest) {
        if (!passwordEncoder.matches(changePasswordRequest.getCurrentPassword(), user.getPassword())) {
            throw new InvalidCurrentPasswordException(user.getEmail());
        }
        if (changePasswordRequest.getCurrentPassword().equals(changePasswordRequest.getNewPassword())) {
            throw new PasswordDoesNotMeetRepetitionConstraint(user.getEmail());
        }
    }
}
