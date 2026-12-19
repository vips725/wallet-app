
package com.vipul.Vipul.pos.system.configuration;

import com.vipul.Vipul.pos.system.security.JwtRequestFilter;
import com.vipul.Vipul.pos.system.service.AppUserDetailsService;

import jakarta.servlet.DispatcherType;

import lombok.RequiredArgsConstructor;

import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final AppUserDetailsService appUserDetailsService;
    private final JwtRequestFilter jwtRequestFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .csrf(AbstractHttpConfigurer::disable)

                .cors(cors -> {})

                .formLogin(AbstractHttpConfigurer::disable)

                .httpBasic(AbstractHttpConfigurer::disable)

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                .authorizeHttpRequests(auth -> auth

                        // Allow Spring Boot error dispatches.
                        // This prevents the real application exception
                        // from being hidden behind a second 403.
                        .dispatcherTypeMatchers(
                                DispatcherType.ERROR
                        ).permitAll()

                        // Allow the error endpoint itself.
                        .requestMatchers("/error").permitAll()

                        // Public endpoints
                        .requestMatchers(
                                HttpMethod.POST,
                                "/register"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/login"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.GET,
                                "/activate"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.GET,
                                "/health",
                                "/status"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.OPTIONS,
                                "/**"
                        ).permitAll()

                        // All other endpoints require JWT authentication.
                        .anyRequest().authenticated()
                )

                .addFilterBefore(
                        jwtRequestFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }

    // Register JWT filter only inside Spring Security.
    @Bean
    public FilterRegistrationBean<JwtRequestFilter>
    jwtRequestFilterRegistration() {

        FilterRegistrationBean<JwtRequestFilter> registration =
                new FilterRegistrationBean<>();

        registration.setFilter(jwtRequestFilter);
        registration.setEnabled(false);

        return registration;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager() {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(appUserDetailsService);

        provider.setPasswordEncoder(passwordEncoder());

        return new ProviderManager(provider);
    }
}
