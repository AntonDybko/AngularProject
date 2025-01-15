package ug.antondybko.api.service;

import jakarta.transaction.Transactional;
import ug.antondybko.api.dto.request.CreateGameRequest;
import ug.antondybko.api.dto.request.UpdateGameRequest;
import ug.antondybko.api.entity.Game;
import ug.antondybko.api.exception.EntityNotFoundException;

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
    List<Game> getGames();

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
}
