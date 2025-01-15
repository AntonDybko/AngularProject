package ug.antondybko.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@EqualsAndHashCode(callSuper = true)
@Schema(description = "Response with game and it's events")
public class FullGameResponse extends GameResponse{

    @Schema(description = "Author", example = "Alex corp")
    private String author;

    @Schema(description = "Price", example = "19.99")
    private BigDecimal price;

    @Schema(description = "Date of publishing", example = "2025-01-20")
    private LocalDate publishingDate;

    @Schema(description = "List of events")
    private List<EventResponse> events;
}
