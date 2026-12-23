package com.vipul.Vipul.pos.system.contorller;

import jakarta.validation.Valid;
import com.vipul.Vipul.pos.system.dto.AuthDTO;
import com.vipul.Vipul.pos.system.dto.ProfileDTO;
import com.vipul.Vipul.pos.system.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



//what advantage grpc provides which json or http dont also what exactly is proto i got to know what u r doing what does it do    ,, gent no longer needs PostgreSQL credentials or a database connection. It only needs access to Solana RPC and the central gRPC service.  what code did u write or what did u use to make it do this   ,,,,,,,,
//1. he agent collects a batch.
//2. The central server temporarily goes offline.
//3. The agent tries three times and fails.  this entire workflow with codebase explain me ok                      place the existing src/main.rs comp   aslo this was 134 line code it got to 34 how this deduction in code and no error 

import java.util.Map;

@RestController
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @PostMapping("/register")
    public ResponseEntity<ProfileDTO> registerProfile(
            @Valid @RequestBody ProfileDTO profileDTO
    ) {
        ProfileDTO registeredProfile =
                profileService.registerProfile(profileDTO);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(registeredProfile);
    }

    @GetMapping("/activate")
    public ResponseEntity<String> activationProfile(
            @RequestParam String token
    ) {

        boolean isActivated =
                profileService.activateProfile(token);

        if (isActivated) {
            return ResponseEntity.ok(
                    "Profile activated successfully"
            );
        } else {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("Activation token not found or already used");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody AuthDTO authDTO) {
        try {
            // Check the password first, so inactive status is only shown to the account owner
            Map<String, Object> response = profileService.authenticateAndGenerateToken(authDTO);
            if (!profileService.isAccountActive(authDTO.getEmail())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("message", "Account is not active. Please activate it first."));
            }
            return ResponseEntity.ok(response);
        } catch (org.springframework.security.core.AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Wrong email or password"));
        }
    }
}
