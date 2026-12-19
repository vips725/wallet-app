
package com.vipul.Vipul.pos.system.security;

import com.vipul.Vipul.pos.system.util.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtRequestFilter extends OncePerRequestFilter {

    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        System.out.println("\n========== JWT DEBUG ==========");
        System.out.println("Request: " + request.getMethod()
                + " " + request.getRequestURI());

        String authHeader = request.getHeader("Authorization");

        System.out.println("Authorization header present: "
                + (authHeader != null));

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            System.out.println("FAILED: Bearer token missing.");
            filterChain.doFilter(request, response);
            return;
        }

        String jwt = authHeader.substring(7);

        try {
            String email = jwtUtil.extractUsername(jwt);

            System.out.println("JWT subject successfully extracted.");

            UserDetails userDetails =
                    userDetailsService.loadUserByUsername(email);

            System.out.println("User successfully loaded.");

            boolean valid = jwtUtil.validateToken(jwt, userDetails);

            System.out.println("JWT validation result: " + valid);

            if (valid) {
                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );

                authentication.setDetails(
                        new WebAuthenticationDetailsSource()
                                .buildDetails(request)
                );

                SecurityContextHolder.getContext()
                        .setAuthentication(authentication);

                System.out.println("Authentication successfully set: "
                        + SecurityContextHolder.getContext()
                        .getAuthentication().isAuthenticated());
            } else {
                System.out.println("FAILED: JWT validation returned false.");
                SecurityContextHolder.clearContext();
            }

        } catch (Exception e) {
            System.out.println("JWT AUTHENTICATION FAILED: "
                    + e.getClass().getSimpleName()
                    + " - " + e.getMessage());

            SecurityContextHolder.clearContext();
        }

        System.out.println("========== END JWT DEBUG ==========\n");

        filterChain.doFilter(request, response);
    }
}
