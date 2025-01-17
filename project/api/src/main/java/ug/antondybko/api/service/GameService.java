package ug.antondybko.api.service;

import ug.antondybko.api.dto.request.CreateGameRequest;
import ug.antondybko.api.dto.request.UpdateGameRequest;
import ug.antondybko.api.entity.Event;
import ug.antondybko.api.entity.Game;

import java.util.List;

/**
 * Service for interacting with {@link GameServiceImpl} for the appointment
 * entity.
 */
public interface GameService {

    /**
     * Create new game.
     *
     * @param request The request containing the details of the game
     * @return The new game
     */
    Game createGame(CreateGameRequest request);

    /**
     * Return all games.
     *
     * @return List of all games
     */
    List<Game> findAll();

    /**
     * Retrieves a game by its unique ID.
     *
     * @param id The unique ID to process
     * @return The game based on unique ID
     */
    Game findById(Long id);

    /**
     * Retrieves a game by its unique ID.
     *
     * @param request The request containing the details of the game to update
     * @param id The unique ID to process
     * @return The game based on unique ID
     */
    Game updateGame(UpdateGameRequest request, Long id);

    /**
     * Delete event by its unique ID.
     *
     * @param eventId The unique ID to process
     */
    void deleteEvent(Long eventId);

    /**
     * Delete game by its unique ID.
     *
     * @param gameId The unique ID to process
     */
    void deleteGame(Long gameId);

    /**
     * Retrieves game's events by its unique ID.
     *
     * @param gameId The unique ID to process
     * @return The list of events based on unique game ID
     */
    List<Event> findEventsByGameId(Long gameId);
}
