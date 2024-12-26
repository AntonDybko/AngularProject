package ug.antondybko.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ug.antondybko.api.entity.Person;

/**
 * Repository for the person entity.
 */
public interface PersonRepository extends JpaRepository<Person, Long> {

}
