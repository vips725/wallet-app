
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

		// Load existing Brevo API key
		String brevoApiKey = get(dotenv, "BREVO_API_KEY");
		String fromEmail = get(dotenv, "BREVO_FROM_EMAIL");

		// Load PostgreSQL configuration
		String dbUrl = get(dotenv, "SPRING_DATASOURCE_URL");
		String dbUsername = get(dotenv, "SPRING_DATASOURCE_USERNAME");
		String dbPassword = get(dotenv, "SPRING_DATASOURCE_PASSWORD");

		// Load production profile and JWT secret
		String activeProfile = get(dotenv, "SPRING_PROFILES_ACTIVE");
		String jwtSecret = get(dotenv, "JWT_SECRET");

		// Validate Brevo API configuration
		if (isMissing(brevoApiKey) || isMissing(fromEmail)) {
			throw new IllegalStateException(
					"Missing Brevo API configuration."
			);
		}

		// Make Brevo API configuration available to Spring
		System.setProperty("BREVO_API_KEY", brevoApiKey);
		System.setProperty("BREVO_FROM_EMAIL", fromEmail);

		// Activate profile
		if (!isMissing(activeProfile)) {
			System.setProperty("spring.profiles.active", activeProfile);
		}

		// PostgreSQL configuration
		if (!isMissing(dbUrl)) {
			System.setProperty("SPRING_DATASOURCE_URL", dbUrl);
		}

		if (!isMissing(dbUsername)) {
			System.setProperty("SPRING_DATASOURCE_USERNAME", dbUsername);
		}

		if (!isMissing(dbPassword)) {
			System.setProperty("SPRING_DATASOURCE_PASSWORD", dbPassword);
		}

		// JWT configuration
		if (!isMissing(jwtSecret)) {
			System.setProperty("JWT_SECRET", jwtSecret);
		}

		// Validate production configuration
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

		System.out.println("Brevo API key configured: "
				+ !isMissing(brevoApiKey));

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
