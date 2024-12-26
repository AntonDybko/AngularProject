package ug.antondybko.api.config.properties;

import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/**
 * Application configuration properties from the root of application.yml.
 */
@Validated
@ConfigurationProperties(prefix = "file.storage.location")
public record FileConfig(
    @NotBlank(message = "baseDirectory must not be blank")
    String baseDirectory,

    @NotBlank(message = "defaultProfilePicturePath must not be blank")
    String defaultProfilePicturePath
) {

}
