package ug.antondybko.api.service.password;

import ug.antondybko.api.dto.request.ChangePasswordRequest;
import ug.antondybko.api.entity.User;

/**
 * Service for interacting with {@link PasswordServiceImpl} for handling reset password operations.
 *
 */
public interface PasswordService {


  /**
   * Changes the password for the logged-in user.
   *
   * @param user                  The user to process
   * @param changePasswordRequest The request to process matching password
   */
  void changePassword(User user, ChangePasswordRequest changePasswordRequest);
}
