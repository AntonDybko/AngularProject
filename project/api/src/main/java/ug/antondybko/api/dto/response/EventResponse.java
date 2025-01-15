package ug.antondybko.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Schema(description = "Response with event")
public class EventResponse {
    @Schema(description = "Game id", example = "10")
    private long id;

    @Schema(description = "Event name", example = "Tournament")
    private String name;

    @Schema(description = "Event start date", example = "2025-01-20")
    private LocalDate dateFrom;

    @Schema(description = "Event end date", example = "2025-01-22")
    private LocalDate dateTo;
}
