package ug.antondybko.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ug.antondybko.api.entity.Event;

/**
 * Repository for the event entity.
 */
public interface EventRepository extends JpaRepository<Event, Long> {

}
