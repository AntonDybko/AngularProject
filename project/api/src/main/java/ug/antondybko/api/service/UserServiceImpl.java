package ug.antondybko.api.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ug.antondybko.api.config.properties.AppConfig;
import ug.antondybko.api.dto.request.SignUpRequest;
import ug.antondybko.api.entity.Person;
import ug.antondybko.api.entity.User;
import ug.antondybko.api.exception.auth.UserAlreadyExistsException;
import ug.antondybko.api.repository.PersonRepository;
import ug.antondybko.api.repository.UserRepository;


/**
 * Service for the User entity.
 */
@Log4j2
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

  private final PersonRepository personRepository;
  private final UserRepository userRepository;

  @Override
  public UserDetailsService getUserDetailsService() {
    return this::findByEmail;
  }

  @Override
  public User findByEmail(String email) {
    return userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException(
                "User with email " + email + " not found."));
  }

  @Override
  @Transactional
  public User create(SignUpRequest request) {
    checkIfUserExistsByEmail(request.getEmail());
    User user = createUserForPerson(request);
    Person person = createPerson(request, user);
    user.setPerson(person);
    log.info("Attempt to create a user for {}", user.getEmail());
    return userRepository.save(user);
  }


  /**
   * Creates the user entity based on the details provided in the registration request.
   *
   * @param request The registration request containing address details
   * @return The user entity created
   */
  private User createUserForPerson(SignUpRequest request) {
    return User.builder()
            .email(request.getEmail())
            .password(request.getPassword())
            .build();
  }

  /**
   * Creates and saves the patient entity based on the registration request, address, contact info
   * and user.
   *
   * @param request     The registration request containing patient details
   * @param user        The user entity to associate with the patient
   * @return The saved patient entity
   */
  private Person createPerson(SignUpRequest request, User user) {
    return personRepository.save(Person.builder()
            .birthDate(request.getBirthDate())
            .name(request.getName())
            .surname(request.getSurname())
            .user(user)
            .build());
  }

  /**
   * Checks if user exists by specific email.
   *
   * @param email The email to process
   */
  private void checkIfUserExistsByEmail(String email) {
    if (userRepository.existsByEmail(email)) {
      throw new UserAlreadyExistsException(email);
    }
  }

}
