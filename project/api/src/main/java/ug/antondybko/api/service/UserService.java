package ug.antondybko.api.service;

import org.springframework.security.core.userdetails.UserDetailsService;
import ug.antondybko.api.dto.request.ChangePasswordRequest;
import ug.antondybko.api.dto.request.SignUpRequest;
import ug.antondybko.api.dto.request.UpdateUserInfoRequest;
import ug.antondybko.api.dto.response.UserInfoResponse;
import ug.antondybko.api.entity.User;

/**
 * Service for interacting with {@link UserServiceImpl} which the user entity.
 */
public interface UserService {

    /**
     * Retrieves the instance used for authentication and authorization.
     *
     * @return The user detail service founded by email
     */
    UserDetailsService getUserDetailsService();

    /**
     * Finds a user by their email address.
     *
     * @param email The email address of the user to find
     * @return The user associated with the specified email
     */
    User findByEmail(String email);

    /**
     * Creates a new patient user based on the provided registration request.
     *
     * @param request The request contains patient details
     * @return The user patient created entity
     */
    User create(SignUpRequest request);

    /**
     * Retrieves all user information (name, surname, birthday date, phone number) for the specified user.
     *
     * @param user The user whose information is being retrieved
     * @return The user info containing the user's complete information
     */
    UserInfoResponse getUserInfo(User user);

    /**
     * Updates the information of the specified user.
     *
     * @param user    The user whose personal information is being updated
     * @param request The request containing updated personal details
     * @return The personal info with the updated personal information
     */
    UserInfoResponse updateUserInfo(User user, UpdateUserInfoRequest request);

    /**
     * Resets the password for the given user.
     *
     * @param user            The user who password is being reset
     * @param encodedPassword The new encoded password for the user
     */
    void changePassword(User user, String encodedPassword);
}
