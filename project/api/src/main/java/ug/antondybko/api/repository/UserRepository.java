package ug.antondybko.api.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import ug.antondybko.api.entity.User;

/**
 * Repository for the User entity.
 */
public interface UserRepository extends JpaRepository<User, Long> {

  Optional<User> findByEmail(String email);

  boolean existsByEmail(String email);

  @Query("SELECT COALESCE(u.invoiceEmail, u.email) FROM User u WHERE u.id= :userId")
  Optional<String> findInvoiceEmailByUserId(@Param("userId") Long userId);

}
