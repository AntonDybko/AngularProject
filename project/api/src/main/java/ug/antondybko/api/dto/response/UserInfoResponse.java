package ug.antondybko.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * Response with user info.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Response with user info")
public class UserInfoResponse {

    @Schema(description = "Name", example = "Alex")
    private String name;

    @Schema(description = "Surname", example = "Smith")
    private String surname;

    @Schema(description = "Email", example = "Smith@gmail.com")
    private String email;

    @Schema(description = "Date of birth in yyyy-mm-dd", example = "2000-07-09")
    private LocalDate birthDate;

    @Schema(description = "Phone", example = "11222333444")
    private String phone;
}
