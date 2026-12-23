
package com.vipul.Vipul.pos.system.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.Map;

@Service
public class EmailService {

    private final RestClient brevoClient;
    private final String apiKey;
    private final String fromEmail;

    public EmailService(
            @Value("${BREVO_API_KEY:}") String apiKey,
            @Value("${BREVO_FROM_EMAIL}") String fromEmail
    ) {
        this.apiKey = apiKey;
        this.fromEmail = fromEmail;

        this.brevoClient = RestClient.builder()
                .baseUrl("https://api.brevo.com")
                .build();
    }

    public void sendEmail(String to, String subject, String body) {

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "BREVO_API_KEY is missing from environment variables."
            );
        }

        Map<String, Object> payload = Map.of(
                "sender", Map.of(
                        "name", "Money Manager",
                        "email", fromEmail
                ),
                "to", List.of(
                        Map.of("email", to)
                ),
                "subject", subject,
                "textContent", body
        );

        try {

            brevoClient.post()
                    .uri("/v3/smtp/email")
                    .header("api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .body(payload)
                    .retrieve()
                    .toBodilessEntity();

            System.out.println(
                    "Email sent successfully to: " + to
            );

        } catch (RestClientResponseException e) {

            System.err.println(
                    "Brevo API HTTP error: " + e.getStatusCode()
            );

            System.err.println(e.getResponseBodyAsString());

            throw new RuntimeException(
                    "Brevo email failed: " + e.getResponseBodyAsString(),
                    e
            );

        } catch (RestClientException e) {

            throw new RuntimeException(
                    "Brevo connection failed: " + e.getMessage(),
                    e
            );
        }
    }
}
