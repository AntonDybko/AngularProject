package ug.antondybko.api.config.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * Application configuration properties from the root of application.yml.
 */
@ConfigurationProperties(prefix = "messages")
public record MessagesConfig(
    String signup
) {
}
