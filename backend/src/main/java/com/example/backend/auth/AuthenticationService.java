package com.example.backend.auth;

import com.example.backend.config.JwtService;
import com.example.backend.email.MailService;
import com.example.backend.passwordreset.PasswordResetTokenRepository;
import com.example.backend.passwordreset.PasswordResetTokenService;
import com.example.backend.user.Role;
import com.example.backend.user.UserDb;
import com.example.backend.user.UserRepository;
import com.example.backend.passwordreset.PasswordResetToken;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;
import java.time.LocalDateTime;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

        private final UserRepository repository;
        private final PasswordEncoder passwordEncoder;
        private final AuthenticationManager authenticationManager;
        private final JwtService jwtService;
        private final UserDetailsService userDetailsService;
        private final PasswordResetTokenService passwordResetTokenService;
        private final MailService mailService;
        private final PasswordResetTokenRepository passwordResetTokenRepository;

        public AuthenticationResponse register(RegisterRequest request) {
                var user = UserDb.builder()
                                .firstname(request.getFirstname())
                                .lastname(request.getLastname())
                                .email(request.getEmail())
                                .pass(passwordEncoder.encode(request.getPassword()))
                                .role(Role.USER)
                                .build();
                repository.save(user);

                var jwtToken = jwtService.generateToken(user);

                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .build();
        }

        public AuthenticationResponse authenticate(LoginRequest request) {
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                request.getEmail(),
                                                request.getPassword()));

                var user = repository.findByEmail(request.getEmail())
                                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
                var jwtAccessToken = jwtService.generateToken(user);

                return AuthenticationResponse.builder()
                                .token(jwtAccessToken)
                                .build();
        }

        public void forgetPasswordService(ForgetPassword request) {
                UserDb user = (UserDb) userDetailsService
                                .loadUserByUsername(request.getEmail());

                String token = passwordResetTokenService.createResetToken(user);

                mailService.sendTextMessage(
                                user.getEmail(),
                                "Password Reset Request",
                                "Click this link to reset your password :"
                                                + "http://localhost:5173/reset-password?token=" + token);

                // return "If an account exists with that email ,a password reset link has been
                // sent .";
                // I can make it return the massage here or inside the specific API

        }

        @Transactional
        public void resetPasswordService(ResetPassword request) {
                PasswordResetToken token = passwordResetTokenRepository.findByToken(request.getToken())
                                .orElseThrow(() -> new IllegalArgumentException("Invalid reset token"));

                if (token.isUsed() ||
                                token.getExpiresAt() == null ||
                                !token.getExpiresAt().isAfter(LocalDateTime.now())) {
                        throw new IllegalArgumentException("Invalid or expired reset token ");
                }

                UserDb user = token.getUser();
                String encodedNewPass = passwordEncoder.encode(request.getNewPassword());
                user.setPass(encodedNewPass);

                repository.save(user);

                token.setUsed(true);
                passwordResetTokenRepository.save(token);
        }

}
