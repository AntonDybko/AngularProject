package ug.antondybko.api.service;

import org.springframework.security.core.userdetails.UserDetailsService;
import ug.antondybko.api.dto.request.SignUpRequest;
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
}
