package ug.antondybko.api.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import ug.antondybko.api.entity.User;

/**
 * Repository for the User entity.
 */
public interface UserRepository extends JpaRepository<User, Long> {

  Optional<User> findByEmail(String email);

  boolean existsByEmail(String email);
}
