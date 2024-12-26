package ug.antondybko.api.service;

import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ug.antondybko.api.config.properties.AppConfig;
import ug.antondybko.api.entity.User;
import ug.antondybko.api.repository.PersonRepository;
import ug.antondybko.api.repository.UserRepository;


/**
 * Service for the User entity.
 */
@Log4j2
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

  private final AppConfig appConfig;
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
  public User create(Registration request request) {
    checkIfUserExistsByEmail(request.getEmail());
    if (!request.getCheckboxTermsAndConditions()) {
      throw new TermsAndConditionsNotAcceptedException(request.getEmail());
    }
    User user = createUserForPatient(request);
    Address address = createAddress(request);
    ContactInfo contactInfo = createContactInfoForPatient(request);
    Patient patient = createPatient(request, address, contactInfo, user);
    user.setPerson(patient);
    log.info("Attempt to create a user for {}", user.getEmail());
    return save(user);
  }

  @Override
  @Transactional
  public User createDoctor(DoctorRegistrationRequest request, String encodedPwd) {
    checkIfUserExistsByEmail(request.getEmail());
    Location location = locationService.findById(request.getLocationId());
    List<Specialization> specializationList = specializationService.findAllById(request
        .getSpecializationIds());

    List<Long> missingSpecializationIds = specializationService.getListOfMissingSpecializations(
        specializationList, request.getSpecializationIds()
    );
    if (!missingSpecializationIds.isEmpty()) {
      throw new SpecializationsNotFoundException(missingSpecializationIds);
    }
    User user = createUserForDoctor(request, encodedPwd);
    ContactInfo contactInfo = getContactInfoForDoctor(request);
    Doctor doctor = getCreatedDoctor(request, location, specializationList, contactInfo, user);
    user.setPerson(doctor);
    log.info("Attempt to create a doctor for {}", user.getEmail());
    return save(user);
  }

  @Override
  @Transactional
  public void resetPassword(User user, String encodedPassword) {
    if (!user.isCheckboxTermsAndConditions()) {
      throw new TermsAndConditionsNotAcceptedException(user.getEmail());
    }
    user.setPassword(encodedPassword);
    log.info("Attempt to reset password for the user with id {}", user.getId());
    save(user);
  }

  @Override
  public AddressInfoResponse getAddressInfo(User user) {
    Address address = user.getPerson().getAddress();
    return address == null ? null : AddressInfoResponse.builder()
            .streetAddress(address.getStreetAddress())
            .house(address.getHouse())
            .apartment(address.getApartment())
            .city(address.getCity())
            .state(address.getState())
            .zip(address.getZip())
            .build();
  }

  @Override
  public ContactInfoResponse getContactInfo(User user) {
    ContactInfo contactInfo = user.getPerson().getContactInfo();
    return ContactInfoResponse.builder()
            .phone(contactInfo.getPhone())
            .email(user.getEmail())
            .build();
  }

  @Override
  public PersonalInfoResponse getPersonalInfo(User user) {
    Person person = user.getPerson();
    return PersonalInfoResponse.builder()
            .name(person.getName())
            .surname(person.getSurname())
            .birthDate(person.getBirthDate())
            .citizenship(person.getCitizenship())
            .sex(person.getSex())
            .build();
  }

  @Override
  public UserInfoResponse getUserInfo(User user) {
    AddressInfoResponse addressInfo = getAddressInfo(user);
    ContactInfoResponse contactInfo = getContactInfo(user);
    PersonalInfoResponse personalInfo = getPersonalInfo(user);
    return UserInfoResponse.builder()
            .checkboxTermsAndConditions(user.isCheckboxTermsAndConditions())
            .personalInfo(personalInfo)
            .addressInfo(addressInfo)
            .contactInfo(contactInfo)
            .build();
  }

  @Override
  @Transactional
  public PersonalInfoResponse updatePersonalInfo(User user, PersonalInfoRequest request) {
    Person person = user.getPerson();
    person.setName(request.getName());
    person.setSurname(request.getSurname());
    person.setBirthDate(request.getBirthDate());
    person.setCitizenship(request.getCitizenship());
    person.setSex(request.getSex());
    log.info("Attempt to update personal info for the user with id {}", user.getId());
    personRepository.save(person);
    return getPersonalInfo(user);
  }

  @Override
  @Transactional
  public AddressInfoResponse updateAddressInfo(User user, AddressInfoRequest request) {
    Address address = user.getPerson().getAddress();
    if (address == null) {
      throw new UpdatingNotExistingFieldsException();
    }
    address.setStreetAddress(request.getStreetAddress());
    address.setHouse(request.getHouse());
    address.setApartment(request.getApartment());
    address.setCity(request.getCity());
    address.setState(request.getState());
    address.setZip(request.getZip());
    log.info("Attempt to update address info for the user with id {}", user.getId());
    addressRepository.save(address);
    return getAddressInfo(user);
  }

  @Override
  @Transactional
  public ContactInfoResponse updateContactInfo(User user, ContactInfoRequest request) {
    ContactInfo userContactInfo = user.getPerson().getContactInfo();
    userContactInfo.setPhone(request.getPhone());
    log.info("Attempt to phone number for the user with id {}", user.getId());
    save(userContactInfo);
    return getContactInfo(user);
  }

  @Override
  public User save(User user) {
    return repository.save(user);
  }

  @Override
  public ContactInfo save(ContactInfo contactInfo) {
    return contactInfoRepository.save(contactInfo);
  }

  @Override
  public InvoiceEmailResponse getUserInvoiceEmail(Long id) {
    String invoiceEmailByUserId = userRepository.findInvoiceEmailByUserId(id)
        .orElseThrow(() -> new UsernameNotFoundException(String.format("User with id %d not found",
            id)));
    return InvoiceEmailResponse.builder()
            .invoiceEmail(invoiceEmailByUserId)
            .build();
  }

  /**
   * Creates the user entity based on the details provided in the registration request.
   *
   * @param request The registration request containing address details
   * @return The user entity created
   */
  private User createUserForPatient(PatientRegistrationRequest request) {
    return User.builder()
            .email(request.getEmail())
            .password(request.getPassword())
            .role(Role.PATIENT)
            .enabled(false)
            .userStatus(WAITING_FOR_CONFIRMATION)
            .checkboxTermsAndConditions(request.getCheckboxTermsAndConditions())
            .build();
  }

  /**
   * Creates the user entity based on the details provided in the registration request and
   * encoded password.
   *
   * @param request    The registration request containing address details
   * @param encodedPwd The password to save for user
   * @return The user entity created for doctor
   */
  private User createUserForDoctor(DoctorRegistrationRequest request, String encodedPwd) {
    return User.builder()
            .email(request.getEmail())
            .password(encodedPwd)
            .role(Role.DOCTOR)
            .enabled(true)
            .userStatus(ACTIVE)
            .checkboxTermsAndConditions(false)
            .passwordExpirationDate(LocalDateTime.now().plusDays(appConfig
                .temporaryPasswordValidityDays()))
            .build();
  }

  /**
   * Creates and saves the address entity based on the details provided in the registration request.
   *
   * @param request The registration request containing address details
   * @return The saved address entity
   */
  private Address createAddress(PatientRegistrationRequest request) {
    return addressRepository.save(Address.builder()
            .streetAddress(request.getStreetAddress())
            .house(request.getHouse())
            .apartment(request.getApartment())
            .city(request.getCity())
            .state(request.getState())
            .zip(request.getZip())
            .build());
  }

  /**
   * Creates and saves the contact info entity based on the details provided in the patient
   * registration request.
   *
   * @param request The registration request containing contact information
   * @return The saved contact info entity
   */
  private ContactInfo createContactInfoForPatient(PatientRegistrationRequest request) {
    ContactInfo contactInfo = ContactInfo.builder()
        .phone(request.getPhone())
        .build();
    return contactInfoRepository.save(contactInfo);
  }

  /**
   * Creates and saves the patient entity based on the registration request, address, contact info
   * and user.
   *
   * @param request     The registration request containing patient details
   * @param address     The address entity associated with the patient
   * @param contactInfo The contact info entity associated with the patient
   * @param user        The user entity to associate with the patient
   * @return The saved patient entity
   */
  private Patient createPatient(PatientRegistrationRequest request, Address address,
      ContactInfo contactInfo, User user) {
    return patientRepository.save(Patient.builder()
            .birthDate(request.getBirthDate())
            .name(request.getName())
            .surname(request.getSurname())
            .address(address)
            .contactInfo(contactInfo)
            .sex(request.getSex())
            .citizenship(request.getCitizenship())
            .user(user)
            .build());
  }

  /**
   * Creates and saves the doctor entity based on the registration request, location, specialization
   * contact info and user.
   *
   * @param request            The registration request containing patient details
   * @param location           The location of doctor services
   * @param specializationList The specialization of doctor's service
   * @param contactInfo        The contact info entity associated with the patient
   * @param user               The user to process
   * @return The doctor saved entity
   */
  private Doctor getCreatedDoctor(DoctorRegistrationRequest request, Location location,
      List<Specialization> specializationList, ContactInfo contactInfo, User user) {
    return doctorRepository.save(Doctor.builder()
            .licenseNumber(request.getLicenseNumber())
            .location(location)
            .specializations(specializationList)
            .birthDate(request.getBirthDate())
            .name(request.getName())
            .surname(request.getSurname())
            .sex(Gender.NEUTRAL)
            .contactInfo(contactInfo)
            .user(user)
            .build());
  }

  /**
   * Creates and saves the contact info entity based on the details provided in the doctor
   * registration request.
   *
   * @param request The registration request containing contact information
   * @return The saved contact info entity
   */
  private ContactInfo getContactInfoForDoctor(DoctorRegistrationRequest request) {
    ContactInfo contactInfo = ContactInfo.builder()
        .phone(request.getPhone())
        .build();
    contactInfoRepository.save(contactInfo);
    return contactInfo;
  }

  /**
   * Checks if user exists by specific email.
   *
   * @param email The email to process
   */
  private void checkIfUserExistsByEmail(String email) {
    if (repository.existsByEmail(email)) {
      throw new UserAlreadyExistsException(email);
    }
  }

}
