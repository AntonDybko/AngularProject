package ug.antondybko.api.service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import ug.antondybko.api.dto.request.CreateGameRequest;
import ug.antondybko.api.dto.request.UpdateEventRequest;
import ug.antondybko.api.dto.request.UpdateGameRequest;
import ug.antondybko.api.entity.Event;
import ug.antondybko.api.entity.Game;
import ug.antondybko.api.exception.EntityNotFoundException;
import ug.antondybko.api.exception.UnrelatedEventException;
import ug.antondybko.api.repository.EventRepository;
import ug.antondybko.api.repository.GameRepository;

import java.util.List;
import java.util.Objects;
import java.util.function.Consumer;
import java.util.stream.Collectors;

/**
 * Service class for the appointment entity.
 */
@RequiredArgsConstructor
@Service
public class GameServiceImpl implements GameService {

    private final GameRepository gameRepository;
    private final EventRepository eventRepository;

    @Override
    @Transactional
    public Game createGame(
            CreateGameRequest request) {
        Game newGame = Game.builder()
                .title(request.getTitle())
                .author(request.getAuthor())
                .price(request.getPrice())
                .publishingDate(request.getPublishingDate())
                .build();

        if (request.getEvents() != null) {
            List<Event> events = request.getEvents().stream().map(eventRequest ->
                    Event.builder()
                            .name(eventRequest.getName())
                            .dateFrom(eventRequest.getDateFrom())
                            .dateTo(eventRequest.getDateTo())
                            .build()).collect(Collectors.toUnmodifiableList());
            newGame.addEvents(events);
        }
        return gameRepository.save(newGame);
    }

    @Override
    @Transactional
    public Game updateGame(
            UpdateGameRequest request, Long gameId) {
        System.out.println("game id " + gameId);
        Game updatedGame = this.findById(gameId);
        updatedGame.setTitle(request.getTitle());
        updatedGame.setAuthor(request.getAuthor());
        updatedGame.setPrice(request.getPrice());
        updatedGame.setPublishingDate(request.getPublishingDate());

        if (request.getEvents() != null) {
            List<Event> events = request.getEvents().stream().map(eventRequest -> {
                Event event;
                if (eventRequest.getId() == null) {
                    event = Event.builder()
                            .name(eventRequest.getName())
                            .dateFrom(eventRequest.getDateFrom())
                            .dateTo(eventRequest.getDateTo())
                            .build();
                    updatedGame.addEvent(event);
                    return event;
                } else {
                    event = this.findEventById(updatedGame, eventRequest.getId());
                    if (Objects.equals(updatedGame.getId(), event.getGame().getId())) {
                        event.setName(eventRequest.getName());
                        event.setDateFrom(eventRequest.getDateFrom());
                        event.setDateTo(eventRequest.getDateTo());
                        return event;
                    } else {
                        throw new UnrelatedEventException(updatedGame.getId());
                    }
                }
            }).toList();
            System.out.println("events " + events);
            events.forEach(x -> System.out.println(x.toString()));
        }
        Game savedGame = gameRepository.save(updatedGame);
        System.out.println(" post save" + savedGame.getEvents().size());
        return savedGame;
        //return gameRepository.save(newSavedGame);
    }

    @Override
    public void deleteEvent(Long eventId) {
        Event event = this.findEventById(eventId);
        eventRepository.delete(event);
    }

    @Override
    public void deleteGame(Long gameId) {
        Game game = this.findById(gameId);
        gameRepository.delete(game);
    }

    @Override
    public List<Event> findEventsByGameId(Long gameId) {
        return this.findById(gameId).getEvents();
    }

    @Override
    public List<Game> findAll() {
        return gameRepository.findAll();
    }

    @Override
    public Game findById(Long id) {
        return gameRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(Game.class, id));
    }

    private Event findEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(Event.class, id));
    }

    private Event findEventById(Game game, Long id) {
        return game.getEvents().stream().filter(x -> Objects.equals(x.getId(), id)).toList().get(0);
    }
}
