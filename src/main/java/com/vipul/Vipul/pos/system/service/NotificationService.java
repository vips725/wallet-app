
package com.vipul.Vipul.pos.system.service;

import com.vipul.Vipul.pos.system.entity.ProfileEntity;
import com.vipul.Vipul.pos.system.repository.ProfileRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final EmailService emailService;
    private final ProfileService profileService;
    private final ProfileRepository profileRepository;

    private static final ZoneId TIME_ZONE =
            ZoneId.of("Asia/Kolkata");

    // Send a reminder to the currently logged-in user.
    public String sendReminderToCurrentUser() {

        ProfileEntity profile =
                profileService.getCurrentProfile();

        if (!Boolean.TRUE.equals(profile.getIsActive())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Your account is not activated."
            );
        }

        sendReminderEmail(profile);

        return "Daily reminder email sent successfully.";
    }

    // Automatically send daily reminders at 9 AM IST.
    @Scheduled(
            cron = "${app.notifications.daily-reminder-cron:0 0 9 * * *}",
            zone = "Asia/Kolkata"
    )
    public void sendDailyReminders() {

        log.info("Starting daily reminder notification job.");

        List<ProfileEntity> profiles =
                profileRepository.findAll();

        for (ProfileEntity profile : profiles) {

            // Send reminders only to activated accounts.
            if (!Boolean.TRUE.equals(profile.getIsActive())) {
                continue;
            }

            if (profile.getEmail() == null ||
                    profile.getEmail().isBlank()) {
                continue;
            }

            try {

                sendReminderEmail(profile);

                log.info(
                        "Daily reminder sent for profile ID: {}",
                        profile.getId()
                );

            } catch (Exception exception) {

                // One failed email should not stop reminders
                // for the remaining users.
                log.error(
                        "Failed to send reminder for profile ID: {}",
                        profile.getId(),
                        exception
                );
            }
        }

        log.info("Daily reminder notification job completed.");
    }

    private void sendReminderEmail(ProfileEntity profile) {

        LocalDate today = LocalDate.now(TIME_ZONE);

        String name = profile.getFullName() == null
                ? "there"
                : profile.getFullName();

        String subject =
                "Your Daily Money Manager Reminder";

        String body =
                "Hi " + name + ",\n\n" +
                        "This is your daily reminder from Money Manager!\n\n" +
                        "Take a moment to update your financial records for " +
                        today + ".\n\n" +
                        "Remember to:\n" +
                        "- Add today's income.\n" +
                        "- Record your expenses.\n" +
                        "- Review your remaining balance.\n\n" +
                        "Stay consistent and keep your finances organized!\n\n" +
                        "Regards,\n" +
                        "Money Manager Team";

        emailService.sendEmail(
                profile.getEmail(),
                subject,
                body
        );
    }
}

