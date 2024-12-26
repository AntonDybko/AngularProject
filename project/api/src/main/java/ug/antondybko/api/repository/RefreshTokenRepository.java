package ug.antondybko.api.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import ug.antondybko.api.entity.RefreshToken;
import ug.antondybko.api.entity.User;

/**
 * Repository for the refresh token entity.
 */
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Integer> {

  Optional<RefreshToken> findByToken(String token);

  void deleteByUser(User user);
}
