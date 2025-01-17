package ug.antondybko.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.time.LocalDate;

/**
 * Create event request.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Schema(description = "Create event request")
public class CreateEventRequest {

    @Schema(description = "Event name", example = "Tournament")
    @Size(
            min = 2,
            max = 50,
            message = "Event name's length must not be less than 2 or greater than 50 characters"
    )
    @NotBlank(message = "Event name must not be blank")
    private String name;

    @Schema(description = "Event start date", example = "2025-01-20")
    @NotNull(message = "Start date must not be null")
    private LocalDate dateFrom;

    @Schema(description = "Event end date", example = "2025-01-22")
    @NotNull(message = "End date must not be null")
    private LocalDate dateTo;
}
