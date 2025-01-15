package ug.antondybko.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Schema(description = "Response with game and it's events")
public class GameResponse {

    @Schema(description = "Game id", example = "10")
    private long id;

    @Schema(description = "Title", example = "chess")
    private String title;

    @Schema(description = "Author", example = "Alex corp")
    private String author;

    @Schema(description = "Price", example = "19.99")
    private BigDecimal price;

    @Schema(description = "Date of publishing", example = "2025-01-20")
    private LocalDate publishingDate;
}
