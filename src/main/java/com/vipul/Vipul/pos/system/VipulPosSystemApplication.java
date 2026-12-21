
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
				.directory(".")
				.ignoreIfMissing()
				.load();

		String username = dotenv.get(
				"BREVO_SMTP_USERNAME",
				System.getenv("BREVO_SMTP_USERNAME")
		);

		String password = dotenv.get(
				"BREVO_SMTP_PASSWORD",
				System.getenv("BREVO_SMTP_PASSWORD")
		);

		String fromEmail = dotenv.get(
				"BREVO_FROM_EMAIL",
				System.getenv("BREVO_FROM_EMAIL")
		);

		if (username == null || password == null || fromEmail == null) {
			throw new IllegalStateException(
					"Missing Brevo SMTP configuration. Check your .env file."
			);
		}

		System.setProperty("BREVO_SMTP_USERNAME", username);
		System.setProperty("BREVO_SMTP_PASSWORD", password);
		System.setProperty("BREVO_FROM_EMAIL", fromEmail);

		SpringApplication.run(
				VipulPosSystemApplication.class,
				args
		);
	}
}

