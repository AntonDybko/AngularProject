package ug.antondybko.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * Update personal info request transfer object.
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(description = "Update personal info request")
public class UpdateUserInfoRequest {

    @Schema(description = "Name", example = "Alex")
    @Size(
            min = 2,
            max = 50,
            message = "Name's length must not be less than 2 or greater than 50 characters"
    )
    private String name;

    @Schema(description = "Surname", example = "Smith")
    @Size(
            min = 2,
            max = 50,
            message = "Surname's length must not be less than 2 or greater than 50 characters"
    )
    private String surname;

    @Schema(description = "Date of birth in yyyy-mm-dd", example = "2000-07-09")
    @Past(message = "Birth date must be in the past")
    private LocalDate birthDate;

    @Schema(description = "Phone number", example = "15551234567")
    @Size(
            min = 11,
            max = 11,
            message = "Phone number's length must be 11 characters"
    )
    private String phone;
}