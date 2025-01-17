package ug.antondybko.api.mapper;

import org.springframework.stereotype.Component;
import ug.antondybko.api.dto.response.EventResponse;
import ug.antondybko.api.dto.response.GameResponse;
import ug.antondybko.api.entity.Event;
import ug.antondybko.api.entity.Game;

import java.util.List;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Mapper that converts a list of events to a list of event response.
 */
@Component
public class EventToResponseMapper implements Function<List<Event>,
        List<EventResponse>> {

    @Override
    public List<EventResponse> apply(List<Event> games) {
        return games.stream()
                .map(g -> EventResponse.builder()
                        .id(g.getId())
                        .name(g.getName())
                        .dateFrom(g.getDateFrom())
                        .dateTo(g.getDateTo())
                        .build())
                .collect(Collectors.toList());
    }
}
