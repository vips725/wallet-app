
package com.vipul.Vipul.pos.system.contorller;

import com.vipul.Vipul.pos.system.service.NotificationService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    @PostMapping("/send-reminder")
    public ResponseEntity<Map<String, String>> sendReminder() {

        String message =
                notificationService.sendReminderToCurrentUser();

        return ResponseEntity.ok(
                Map.of("message", message)
        );
    }
}
