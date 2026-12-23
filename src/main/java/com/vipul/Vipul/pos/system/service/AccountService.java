package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import com.vipul.Vipul.pos.system.repository.ProfileRepository;
import java.time.LocalDateTime;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AccountService {
    private final ProfileRepository profileRepository;
    private final ProfileService profileService;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    @Value("${BACKEND_URL: https://wallet-app-yt81.onrender.com}")
    private String backendUrl;

    public void forgotPassword(String email) {
        profileRepository.findByEmail(email).ifPresent(profile -> {
            profile.setResetToken(UUID.randomUUID().toString());
            profile.setResetExpiry(LocalDateTime.now().plusMinutes(15));
            profileRepository.save(profile);
            emailService.sendEmail(email, "Reset your Money Manager password",
                    "Your reset code (valid for 15 minutes): " + profile.getResetToken());
        });
    }

    public void resetPassword(String token, String newPassword) {
        ProfileEntity profile = profileRepository.findByResetToken(token)
                .filter(p -> p.getResetExpiry() != null && p.getResetExpiry().isAfter(LocalDateTime.now()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Reset code is invalid or expired"));
        profile.setPassword(passwordEncoder.encode(newPassword));
        profile.setResetToken(null);
        profile.setResetExpiry(null);
        profileRepository.save(profile);
    }

    public void changePassword(String currentPassword, String newPassword) {
        ProfileEntity profile = profileService.getCurrentProfile();
        if (!passwordEncoder.matches(currentPassword, profile.getPassword())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current password is wrong");
        }
        profile.setPassword(passwordEncoder.encode(newPassword));
        profileRepository.save(profile);
    }

    public void resendActivation(String email) {
        profileRepository.findByEmail(email)
                .filter(p -> !Boolean.TRUE.equals(p.getIsActive()))
                .ifPresent(p -> emailService.sendEmail(email, "Activate your Money Manager account",
                        "Click to activate: " + backendUrl + "/activate?token=" + p.getActivationToken()));
    }
}
