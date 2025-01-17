package ug.antondybko.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ug.antondybko.api.entity.Game;

/**
 * Repository for the game entity.
 */
public interface GameRepository extends JpaRepository<Game, Long> {

}
