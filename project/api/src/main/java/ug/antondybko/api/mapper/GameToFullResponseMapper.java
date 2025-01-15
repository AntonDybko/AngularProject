package ug.antondybko.api.mapper;

import org.springframework.stereotype.Component;
import ug.antondybko.api.dto.response.EventResponse;
import ug.antondybko.api.dto.response.FullGameResponse;
import ug.antondybko.api.dto.response.GameResponse;
import ug.antondybko.api.entity.Game;

import java.util.List;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Mapper that converts a list of hospital services to a list of HospitalServiceResponses.
 */
@Component
public class GameToFullResponseMapper implements Function<List<Game>,
        List<FullGameResponse>> {

    @Override
    public List<FullGameResponse> apply(List<Game> games) {
        return games.stream()
                .map(g -> FullGameResponse.builder()
                        .id(g.getId())
                        .author(g.getAuthor())
                        .title(g.getTitle())
                        .price(g.getPrice())
                        .publishingDate(g.getPublishingDate())
                        .events(g.getEvents().stream().map(e ->
                                EventResponse.builder()
                                        .id(e.getId())
                                        .name(e.getName())
                                        .dateFrom(e.getDateFrom())
                                        .dateTo(e.getDateTo())
                                        .build()).collect(Collectors.toList())
                        )
                        .build())
                .collect(Collectors.toList());
    }
}
