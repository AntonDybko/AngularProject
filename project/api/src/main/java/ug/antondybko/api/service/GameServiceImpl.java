package ug.antondybko.api.service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import ug.antondybko.api.dto.request.CreateGameRequest;
import ug.antondybko.api.dto.request.UpdateGameRequest;
import ug.antondybko.api.entity.Event;
import ug.antondybko.api.entity.Game;
import ug.antondybko.api.exception.EntityNotFoundException;
import ug.antondybko.api.exception.UnrelatedEventException;
import ug.antondybko.api.repository.EventRepository;
import ug.antondybko.api.repository.GameRepository;

import java.util.List;
import java.util.Objects;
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
        Game updatedGame = this.findById(gameId);
        if (request.getTitle() != null) {
            updatedGame.setTitle(request.getTitle());
        }
        if (request.getAuthor() != null) {
            updatedGame.setAuthor(request.getAuthor());
        }
        if (request.getPrice() != null) {
            updatedGame.setPrice(request.getPrice());
        }
        if (request.getPublishingDate() != null) {
            updatedGame.setPublishingDate(request.getPublishingDate());
        }

        if (request.getEvents() != null) {
            List<Event> events = request.getEvents().stream().map(eventRequest -> {
                Event event = this.findEventById(eventRequest.getId());
                if (Objects.equals(updatedGame.getId(), event.getGame().getId())) {
                    event.setName(eventRequest.getName());
                    event.setDateFrom(eventRequest.getDateFrom());
                    event.setDateTo(eventRequest.getDateTo());
                    return eventRepository.save(event);
                } else {
                    throw new UnrelatedEventException(updatedGame.getId());
                }
            }).toList();
            System.out.println(events);
            //updatedGame.setEvents(events);
        }
        Game savedGame = gameRepository.save(updatedGame);
        System.out.println(savedGame.getEvents().size());
        return savedGame;
        //return gameRepository.save(newSavedGame);
    }

    @Override
    public List<Game> getGames() {
        return gameRepository.findAll();
    }

    @Override
    public Game findById(Long id) {
        return gameRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(Game.class, id));
    }

    //@Override
    public Event findEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(Game.class, id));
    }
}
