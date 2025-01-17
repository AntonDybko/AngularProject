package ug.antondybko.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Create game request.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Schema(description = "Create game request")
public class CreateGameRequest {

    @Schema(description = "Title", example = "chess")
    @Size(
            min = 2,
            max = 50,
            message = "Title's length must not be less than 2 or greater than 50 characters"
    )
    @NotBlank(message = "Title must not be blank")
    private String title;

    @Schema(description = "Author", example = "Alex corp")
    @Size(
            min = 2,
            max = 50,
            message = "Author's length must not be less than 2 or greater than 50 characters"
    )
    @NotBlank(message = "Author must not be blank")
    private String author;

    @Schema(description = "Price", example = "19.99")
    @NotNull(message = "Price must not be null")
    @Digits(integer = 8, fraction = 2, message = "Price must have up to 8 digits and 2 decimal places")
    private BigDecimal price;

    @Schema(description = "List of events associated with the game")
    @Valid
    private List<CreateEventRequest> events;

    @Schema(description = "Date of publishing", example = "2025-01-20")
    @NotNull(message = "Date of publishing")
    private LocalDate publishingDate;
}
