package ug.antondybko.api.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ug.antondybko.api.dto.request.CreateGameRequest;
import ug.antondybko.api.dto.request.UpdateGameRequest;
import ug.antondybko.api.dto.response.EventResponse;
import ug.antondybko.api.dto.response.FullGameResponse;
import ug.antondybko.api.dto.response.GameResponse;
import ug.antondybko.api.dto.response.StandardizedResponse;
import ug.antondybko.api.entity.Game;
import ug.antondybko.api.mapper.EventToResponseMapper;
import ug.antondybko.api.mapper.GameToFullResponseMapper;
import ug.antondybko.api.mapper.GameToResponseMapper;
import ug.antondybko.api.service.GameService;

import java.util.List;

/**
 * User profile Controller that handles the user details requests.
 */
@Log4j2
@RestController
@RequiredArgsConstructor
@Tag(name = "User profile Controller", description = "Operations related to user profile")
@RequestMapping("/api/games")
public class GameController {

    private final GameService gameService;
    private final GameToResponseMapper gameToResponseMapper;
    private final GameToFullResponseMapper gameToFullResponseMapper;
    private final EventToResponseMapper eventToResponseMapper;

    /**
     * Get all games.
     */
    @Operation(summary = "Get games")
    @GetMapping("")
    public ResponseEntity<StandardizedResponse<List<GameResponse>>> getGames() {
        StandardizedResponse<List<GameResponse>> response;
        List<GameResponse> games = gameToResponseMapper.apply(gameService.findAll());
        response = StandardizedResponse.ok(
                games,
                HttpStatus.OK.value(),
                "Games were successfully fetched.");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Get game.
     */
    @Operation(summary = "Get game")
    @GetMapping("/{gameId}")
    public ResponseEntity<StandardizedResponse<FullGameResponse>> getGame(
            @PathVariable Long gameId
    ) {
        StandardizedResponse<FullGameResponse> response;
        List<FullGameResponse> games = gameToFullResponseMapper.apply(
                List.of(gameService.findById(gameId)));
        response = StandardizedResponse.ok(
                games.get(0),
                HttpStatus.OK.value(),
                "Game was successfully fetched.");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Get events for game.
     */
    @Operation(summary = "Get events for game")
    @GetMapping("/{gameId}/events")
    public ResponseEntity<StandardizedResponse<List<EventResponse>>> getGameEvents(
            @PathVariable Long gameId
    ) {
        StandardizedResponse<List<EventResponse>> response;
        List<EventResponse> events = eventToResponseMapper.apply(
                gameService.findEventsByGameId(gameId));
        response = StandardizedResponse.ok(
                events,
                HttpStatus.OK.value(),
                "Game was successfully fetched.");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Update game.
     */
    @Operation(summary = "Update game")
    @PutMapping("/{gameId}")
    public ResponseEntity<StandardizedResponse<Long>> updateGame(
            @RequestBody @Valid UpdateGameRequest request,
            @PathVariable Long gameId
            ) {
        StandardizedResponse<Long> response;
        Game newGame = gameService.updateGame(request, gameId);
        response = StandardizedResponse.ok(
                newGame.getId(),
                HttpStatus.OK.value(),
                "Game was successfully updated");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Delete game.
     */
    @Operation(summary = "Delete game")
    @DeleteMapping("/{gameId}")
    public ResponseEntity<StandardizedResponse<Long>> deleteGame(
            @PathVariable Long gameId
    ) {
        StandardizedResponse<Long> response;
        gameService.deleteGame(gameId);
        response = StandardizedResponse.ok(
                null,
                HttpStatus.NO_CONTENT.value(),
                "Game was successfully deleted");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Delete event for game.
     */
    @Operation(summary = "Delete event")
    @DeleteMapping("/events/{eventId}")
    public ResponseEntity<StandardizedResponse<Long>> deleteEventForGame(
            @PathVariable Long eventId
    ) {
        System.out.println("event id " + eventId);
        StandardizedResponse<Long> response;
        gameService.deleteEvent(eventId);
        response = StandardizedResponse.ok(
                null,
                HttpStatus.NO_CONTENT.value(),
                "Event was successfully deleted");
        return ResponseEntity.status(response.getStatus()).body(response);
    }

    /**
     * Create game.
     */
    @Operation(summary = "Create game")
    @PostMapping("")
    public ResponseEntity<StandardizedResponse<Long>> createGame(
            @RequestBody @Valid CreateGameRequest request
    ) {
        StandardizedResponse<Long> response;
        Game newGame = gameService.createGame(request);
        response = StandardizedResponse.ok(
                newGame.getId(),
                HttpStatus.CREATED.value(),
                "New game was successfully created");
        return ResponseEntity.status(response.getStatus()).body(response);
    }
}