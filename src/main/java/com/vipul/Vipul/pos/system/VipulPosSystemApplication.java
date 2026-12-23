
package com.vipul.Vipul.pos.system;

import io.github.cdimascio.dotenv.Dotenv;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class VipulPosSystemApplication {

	public static void main(String[] args) {

		// Copy every .env entry into Spring, without overriding real environment variables
		Dotenv.configure().ignoreIfMissing().load().entries(Dotenv.Filter.DECLARED_IN_ENV_FILE)
				.forEach(entry -> {
					if (System.getenv(entry.getKey()) == null) {
						System.setProperty(entry.getKey(), entry.getValue().trim());
					}
				});
		String profile = System.getProperty("SPRING_PROFILES_ACTIVE");
		if (profile != null) {
			System.setProperty("spring.profiles.active", profile);
		}
		SpringApplication.run(VipulPosSystemApplication.class, args);
	}
}
