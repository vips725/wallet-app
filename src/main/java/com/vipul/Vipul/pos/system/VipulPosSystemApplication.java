
package com.vipul.Vipul.pos.system;

import io.github.cdimascio.dotenv.Dotenv;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class VipulPosSystemApplication {

	public static void main(String[] args) {

		Dotenv dotenv = Dotenv.configure()
				.directory(System.getProperty("user.dir"))
				.ignoreIfMissing()
				.load();

		// Load Brevo configuration
		String smtpUsername = get(dotenv, "BREVO_SMTP_USERNAME");
		String smtpPassword = get(dotenv, "BREVO_SMTP_PASSWORD");
		String fromEmail = get(dotenv, "BREVO_FROM_EMAIL");

		// Load PostgreSQL configuration
		String dbUrl = get(dotenv, "SPRING_DATASOURCE_URL");
		String dbUsername = get(dotenv, "SPRING_DATASOURCE_USERNAME");
		String dbPassword = get(dotenv, "SPRING_DATASOURCE_PASSWORD");

		// Load production profile and JWT secret
		String activeProfile = get(dotenv, "SPRING_PROFILES_ACTIVE");
		String jwtSecret = get(dotenv, "JWT_SECRET");

		// Validate Brevo configuration
		if (isMissing(smtpUsername)
				|| isMissing(smtpPassword)
				|| isMissing(fromEmail)) {

			throw new IllegalStateException(
					"Missing Brevo SMTP configuration."
			);
		}

		// Set Brevo properties
		System.setProperty("BREVO_SMTP_USERNAME", smtpUsername);
		System.setProperty("BREVO_SMTP_PASSWORD", smtpPassword);
		System.setProperty("BREVO_FROM_EMAIL", fromEmail);

		// Activate the profile BEFORE SpringApplication.run()
		if (!isMissing(activeProfile)) {
			System.setProperty("spring.profiles.active", activeProfile);
		}

		// Make PostgreSQL configuration available to Spring
		if (!isMissing(dbUrl)) {
			System.setProperty("SPRING_DATASOURCE_URL", dbUrl);
		}

		if (!isMissing(dbUsername)) {
			System.setProperty("SPRING_DATASOURCE_USERNAME", dbUsername);
		}

		if (!isMissing(dbPassword)) {
			System.setProperty("SPRING_DATASOURCE_PASSWORD", dbPassword);
		}

		if (!isMissing(jwtSecret)) {
			System.setProperty("JWT_SECRET", jwtSecret);
		}

		// Validate PostgreSQL configuration when using prod
		if ("prod".equals(activeProfile)) {

			if (isMissing(dbUrl)
					|| isMissing(dbUsername)
					|| isMissing(dbPassword)
					|| isMissing(jwtSecret)) {

				throw new IllegalStateException(
						"Missing production database or JWT configuration."
				);
			}
		}

		System.out.println("Active profile: "
				+ (isMissing(activeProfile) ? "default" : activeProfile));

		System.out.println("PostgreSQL URL configured: "
				+ !isMissing(dbUrl));

		System.out.println("JWT secret configured: "
				+ !isMissing(jwtSecret));

		SpringApplication.run(
				VipulPosSystemApplication.class,
				args
		);
	}

	private static String get(Dotenv dotenv, String key) {

		String value = dotenv.get(key);

		if (isMissing(value)) {
			value = System.getenv(key);
		}

		return isMissing(value) ? null : value.trim();
	}

	private static boolean isMissing(String value) {
		return value == null || value.isBlank();
	}
}
