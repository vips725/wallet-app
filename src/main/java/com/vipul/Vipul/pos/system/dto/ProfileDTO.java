package com.vipul.Vipul.pos.system.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class ProfileDTO {

    private Long id;
    @NotBlank(message = "Name is required")
    private String fullName;
    @NotBlank @Email(message = "Enter a valid email")
    private String email;
    @NotBlank @Size(min = 8, max = 64, message = "Password needs 8 to 64 characters") @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).*$", message = "Password needs a letter and a number")
    private String password;
    private String profileImageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
