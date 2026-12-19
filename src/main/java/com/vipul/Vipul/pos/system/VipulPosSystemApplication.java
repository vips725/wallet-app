
package com.vipul.Vipul.pos.system;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class VipulPosSystemApplication {

	public static void main(String[] args) {

		System.out.println("Working dir: " + System.getProperty("user.dir"));

		Dotenv dotenv = Dotenv.configure()
				.directory(System.getProperty("user.dir"))
				.ignoreIfMissing()
				.load();

		String username = get(dotenv, "BREVO_SMTP_USERNAME");
		String password = get(dotenv, "BREVO_SMTP_PASSWORD");
		String fromEmail = get(dotenv, "BREVO_FROM_EMAIL");

		StringBuilder missing = new StringBuilder();
		if (username == null) missing.append("BREVO_SMTP_USERNAME ");
		if (password == null) missing.append("BREVO_SMTP_PASSWORD ");
		if (fromEmail == null) missing.append("BREVO_FROM_EMAIL ");

		if (missing.length() > 0) {
			throw new IllegalStateException(
					"Missing Brevo config: " + missing
							+ "| Looked for .env in: " + System.getProperty("user.dir"));
		}

		System.setProperty("BREVO_SMTP_USERNAME", username);
		System.setProperty("BREVO_SMTP_PASSWORD", password);
		System.setProperty("BREVO_FROM_EMAIL", fromEmail);

		SpringApplication.run(VipulPosSystemApplication.class, args);
	}

	private static String get(Dotenv dotenv, String key) {
		String value = dotenv.get(key);
		if (value == null || value.isBlank()) {
			value = System.getenv(key);
		}
		return (value == null || value.isBlank()) ? null : value;
	}
}
