package com.vipul.Vipul.pos.system.contorller;

import com.vipul.Vipul.pos.system.service.AccountService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class AccountController {
    private final AccountService accountService;

    public record EmailRequest(@NotBlank @Email String email) {}
    public record ResetRequest(@NotBlank String token, @NotBlank @Size(min = 8, max = 64, message = "Password needs 8 to 64 characters") @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).*$", message = "Password needs a letter and a number") String newPassword) {}
    public record ChangeRequest(@NotBlank String currentPassword, @NotBlank @Size(min = 8, max = 64, message = "Password needs 8 to 64 characters") @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).*$", message = "Password needs a letter and a number") String newPassword) {}

    @PostMapping("/forgot-password")
    public Map<String, String> forgot(@Valid @RequestBody EmailRequest request) {
        accountService.forgotPassword(request.email());
        return Map.of("message", "If that email is registered, a reset code has been sent.");
    }

    @PostMapping("/reset-password")
    public Map<String, String> reset(@Valid @RequestBody ResetRequest request) {
        accountService.resetPassword(request.token(), request.newPassword());
        return Map.of("message", "Password updated. Please sign in.");
    }

    @PostMapping("/change-password")
    public Map<String, String> change(@Valid @RequestBody ChangeRequest request) {
        accountService.changePassword(request.currentPassword(), request.newPassword());
        return Map.of("message", "Password changed.");
    }

    @PostMapping("/resend-activation")
    public Map<String, String> resend(@Valid @RequestBody EmailRequest request) {
        accountService.resendActivation(request.email());
        return Map.of("message", "If the account needs activation, an email has been sent.");
    }
}
