package ug.antondybko.api.service;

import org.springframework.security.core.userdetails.UserDetailsService;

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
  User create(PatientRegistrationRequest request);

  /**
   * Creates a new doctor user based on the provided registration request and encoded password.
   *
   * @param request    The request containing doctor details
   * @param encodedPwd The encoded password for the doctor
   * @return The user doctor created entity
   */
  User createDoctor(DoctorRegistrationRequest request, String encodedPwd);

  /**
   * Resets the password for the given user.
   *
   * @param user            The user who password is being reset
   * @param encodedPassword The new encoded password for the user
   */
  void resetPassword(User user, String encodedPassword);

  /**
   * Retrieves the address information for the specified user.
   *
   * @param user The user whose address information is being retrieved
   * @return The address info containing the user's address details
   */
  AddressInfoResponse getAddressInfo(User user);

  /**
   * Retrieves the contact information for the specified user.
   *
   * @param user The user whose contact information is being retrieved
   * @return The contact info containing the user's contact details
   */
  ContactInfoResponse getContactInfo(User user);

  /**
   * Retrieves the personal information for the specified user.
   *
   * @param user The user whose personal information is being retrieved
   * @return The personal info containing the user's personal details
   */
  PersonalInfoResponse getPersonalInfo(User user);

  /**
   * Retrieves all user information (address, contact, and personal info) for the specified user.
   *
   * @param user The user whose information is being retrieved
   * @return The user info containing the user's complete information
   */
  UserInfoResponse getUserInfo(User user);

  /**
   * Updates the personal information of the specified user.
   *
   * @param user    The user whose personal information is being updated
   * @param request The request containing updated personal details
   * @return The personal info with the updated personal information
   */
  PersonalInfoResponse updatePersonalInfo(User user, PersonalInfoRequest request);

  /**
   * Updates the address information of the specified user.
   *
   * @param user    The user whose address information is being updated
   * @param request The request containing updated address details
   * @return The address info with the updated address information
   */
  AddressInfoResponse updateAddressInfo(User user, AddressInfoRequest request);

  /**
   * Updates the contact information of the specified user.
   *
   * @param user    The user whose contact information is being updated
   * @param request The request containing updated contact details
   * @return The contact info  with the updated contact information
   */
  ContactInfoResponse updateContactInfo(User user, ContactInfoRequest request);

  /**
   * Persists a user entity to the database.
   *
   * @param user The user entity to save
   * @return The persisted user entity
   */
  User save(User user);

  /**
   * Persists contact information to the database.
   *
   * @param contactInfo The contact info entity to save
   * @return The persisted contact info entity
   */
  ContactInfo save(ContactInfo contactInfo);

  /**
   * Finds invoice email by user unique id.
   *
   * @param id The unique ID to process
   * @return The email object
   */
  InvoiceEmailResponse getUserInvoiceEmail(Long id);
}
