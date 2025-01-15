package ug.antondybko.api.mapper;

import org.springframework.stereotype.Component;
import ug.antondybko.api.dto.response.GameResponse;
import ug.antondybko.api.entity.Game;

import java.util.List;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Mapper that converts a list of hospital services to a list of HospitalServiceResponses.
 */
@Component
public class GameToResponseMapper implements Function<List<Game>,
        List<GameResponse>> {

    @Override
    public List<GameResponse> apply(List<Game> games) {
        return games.stream()
                .map(g -> GameResponse.builder()
                        .id(g.getId())
                        .author(g.getAuthor())
                        .title(g.getTitle())
                        .price(g.getPrice())
                        .publishingDate(g.getPublishingDate())
                        .build())
                .collect(Collectors.toList());
    }
}
