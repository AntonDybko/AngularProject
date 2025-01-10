plugins {
	java
	id("org.springframework.boot") version "3.4.1"
	id("io.spring.dependency-management") version "1.1.7"
}

group = "ug.antondybko"
version = "0.0.1-SNAPSHOT"

java {
	toolchain {
		languageVersion = JavaLanguageVersion.of(17)
	}
}

repositories {
	mavenCentral()
}

dependencies {
	// Spring Starters
	implementation("org.springframework.boot:spring-boot-starter-web")
	implementation("org.springframework.boot:spring-boot-starter-log4j2")
	implementation("org.springframework.boot:spring-boot-starter-security")
	implementation("org.springframework.boot:spring-boot-starter-mail")
	implementation("org.springframework.boot:spring-boot-starter-validation")
	developmentOnly("org.springframework.boot:spring-boot-devtools")

	// JWT
	implementation("io.jsonwebtoken:jjwt-jackson:0.12.6")
	implementation("io.jsonwebtoken:jjwt-api:0.12.6")
	implementation("io.jsonwebtoken:jjwt-impl:0.12.6")

	// Utils
	implementation("org.springframework.boot:spring-boot-starter-thymeleaf")
	implementation("org.springdoc:springdoc-openapi-starter-webmvc-ui:2.6.0")
	implementation("org.projectlombok:lombok")
	implementation("com.github.ben-manes.caffeine:caffeine:3.1.8")
	implementation("org.apache.pdfbox:pdfbox:2.0.32")
	annotationProcessor("org.projectlombok:lombok")
	implementation("org.passay:passay:1.6.4")
	implementation("com.itextpdf:itext7-core:8.0.3")
	implementation("commons-validator:commons-validator:1.7")

	// DB
	implementation("org.liquibase:liquibase-core:4.28.0")
	implementation("org.springframework.boot:spring-boot-starter-data-jpa")
	runtimeOnly("org.postgresql:postgresql")
}

configurations.all {
	exclude(module = "spring-boot-starter-logging")
}

tasks.withType<Test> {
	useJUnitPlatform()
}
